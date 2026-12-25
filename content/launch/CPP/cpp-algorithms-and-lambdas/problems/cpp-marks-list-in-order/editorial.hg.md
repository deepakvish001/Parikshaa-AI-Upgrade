## Samasya

**Students ko marks ke order mein kaise lagayein, sabse zyada pehle, aur barabar marks naam se?**

```text
Input       Output
3           bina 91
asha 72     chetan 85
bina 91     asha 72
chetan 85
```

Marks 91, 85 aur 72 teeno alag hain, isliye naam ka koi role nahi aur list 91 se 72 tak neeche jaati hai.

## Samasya samjho

- List ki har line ek `Student` hai jiske do fields hain.
- Pehle marks faisla karte hain. Naam tabhi dekha jaata hai jab do marks barabar hon.

> **Note:** marks ke liye order neeche ki taraf hai aur naam ke liye upar ki taraf.

## Hal tak pahuncho

### Example 1: top par do students tie

`dev 80`, `cara 80` aur `bela 60` lo. dev aur cara ke marks barabar hain, to naam compare hote hain: `cara` `dev` se pehle hai. Dono mein se kisi ko bela ke saamne rakho to marks alag hain, aur 80 60 se pehle jaata hai. List banti hai cara, dev, bela.

**Kyun ye example?** isme rule ke dono hisse lagte hain, aur tie ulte order mein type hua hai.

### Brute force

Sab students mein dhoondo ki pehle kise aana chahiye, use aage le jao, aur baaki par yahi dohrao. `20000` students par ye lagbhag bees crore comparisons hain, zaroorat se bahut dheema.

### Optimal

`std::sort` poori range ko tezi se lagana pehle se jaanta hai. Use bas ek baat chahiye: do students `a` aur `b` mein kya `a` ko `b` se pehle aana hai? Ye jawab ek lambda mein likho, yaani bina naam ka function jo wahin likha jaata hai jahan use hota hai: `[](const Student& a, const Student& b) { ... }`. Andar, marks alag hon to `a.marks > b.marks` return karo, warna `a.name < b.name`. Ise `sort` ka teesra argument banao. Do barabar students ke liye lambda ko false dena chahiye, isliye `>` aur `<` likho, `>=` kabhi nahi.

## Code likho

Input padho, `arrange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(log n) hai.

Aam galti: sirf marks compare karna, jisse barabar students ka order bharose ka nahi rehta.

**Apne tareeke se sort karna ho to sort ko ek lambda do jo bataye ki pehle kaun.**
