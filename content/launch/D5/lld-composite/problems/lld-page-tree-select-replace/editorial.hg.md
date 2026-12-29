## Samasya

**Ek page ko print karo, usme search karo, use badlo aur copy karo, chahe nodes kisi bhi kism ke hon.**

```text
Input                      Output
8                          <div><p class="hot">hi</p><p class="big hot"></p></div>
element page - div -       2
element a page p hot       <p class="hot">hi</p>
text t a hi                <p class="big hot"></p>
element b page p big,hot   replaced
render page                <div><p class="big hot"></p><p class="big hot"></p></div>
select page p hot
replace page a b
render page
```

Dono paragraphs `p` aur `hot` se match karte hain. Doosre ki copy pehle ki jagah leti hai, isliye page use do baar dikhata hai.

## Samasya samjho

- Chaaron methods har node ke hain. Text ke jawab chhote hain: select ke liye kuch nahi, replace ke liye kuch nahi.
- `select` page ke apne elements deta hai, isliye unpar jodi class page mein dikhti hai.
- "Wahi object" matlab memory mein wahi object, sirf waisa dikhna nahi.

> **Note:** Ye Composite pattern hai, aur copy method Prototype pattern jaisa hai.

## Hal tak pahuncho

### Example 1: notice board ka page

`board` mein `list` hai, aur `list` mein `item`. `item` ko `board` se replace karo. Pehle poore board ki copy banti hai, jisme `item` ki bhi copy hai. Phir wo purani jagah jaati hai. Page do level aur gehra hota hai aur phir bhi khatam hota hai.

**Kyun ye example?** Agar khud board andar jaata, to print karna hamesha gol ghoomta rehta.

### Brute force

Page ko string samjho. Render muft hai, par do ek jaise hisse alag nahi pehchaane jaate, aur jo milta hai wo sirf text hai, jisme class nahi jodi ja sakti.

### Optimal

Har class apna hissa karti hai aur call aage deti hai. Element khud ko list mein rakhta hai aur phir apne nodes se poochta hai. `replace` ke liye wo apne har node ko `old` se milata hai, copy ko uski jagah rakhta hai, ya us node se kehta hai ki neeche dekho. `copy` apni class list aur saare nodes ki copies ke saath naya element banata hai. Program ka frame bhi yahi karta hai, isliye koi class nahi poochta.

```text
                «interface»
                 PageNode <-----------------+
  render, select, replace, copy             | 0..*
     ^           ^            ^             |
     |           |            |             |
   Text       Element       Frame (the program's, holds one)
            tag, classes                    |
            append, addClass                |
                 |                          |
                 +--------- holds ----------+
```

## Code likho

Ek `Element` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a command hai aur extra space O(n) hai.

Aam galti: Sirf bahar wale element ki copy banana. Andar ke nodes tab share hote hain, aur page mein jodi class template mein bhi dikhne lagti hai.

**Tree mein har node ki ek jagah hai, isliye jo do baar jaaye uski copy banao.**
