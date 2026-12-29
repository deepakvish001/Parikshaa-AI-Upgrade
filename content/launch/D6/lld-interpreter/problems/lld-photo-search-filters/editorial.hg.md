## Samasya

**Search text ko aise filters mein padho jo photo ko jaanch sakein aur khud ko wapas text mein likh sakein.**

```text
Input                                Output
6                                    p1 p3
photo p1 sea family                  sea and ( family or night )
photo p2 hill
photo p3 sea night
read f sea and ( family or night )
find f
show f
```

`p1` aur `p3` par `sea` hai aur baaki do mein se ek tag; `p2` par `sea` nahi hai. Text mein `or` ek `and` ke andar hai, isliye use brackets chahiye.

## Samasya samjho

- Teen words ka ek kram hai: pehle `not`, phir `and`, phir `or`. Bracket ke andar phir sabse dheele se shuru hota hai.
- Brackets rakhe nahi jaate. Wo sirf tree ka aakaar banate hain, aur `show()` khud dekhta hai ki wo kahan chahiye.
- Hisson ko likhne ke liye filter ko unke baare mein sirf `strength()` jaanna hai.

> **Note:** Har level ke ek method wale reader ko recursive descent kehte hain.

## Hal tak pahuncho

### Example 1: ek chhoti query

`a or not b and c` mein `or` wala method pehle ek `and` group maangta hai aur use `a` milta hai. `or` word ke baad wo agla group maangta hai. Us group ko `not b` milta hai, phir `and` dikhta hai, aur `c` judta hai. Tree hai `Or(a, And(Not(b), c))`, jo bina kisi bracket ke dikhta hai.

**Kyun ye example?** Chhe words mein teeno levels aa jaate hain.

### Brute force

Har photo ke liye text ko stack se phir se nikalo. Text ke liye sahi hai, par program filters se bhi filter banata hai, aur unka koi text nahi hota.

### Optimal

Har tarah ka filter ek class hai jisme wahi teen methods hain, isliye koi bhi filter kisi ke bhi andar fit hota hai, program ka `Xor` bhi. Reader mein har level ka ek method hai aur wo sirf tree banata hai. Photo jaanchna aur text likhna filters khud karte hain.

```text
  FilterReader --- makes ---> «interface» Filter <-------------+
  read(text)                  matches(photo)                   |
                              show(), strength()               |
                               ^    ^    ^    ^    ^           |
          +--------------------+    |    |    |    +--------+  |
          |          +--------------+    |    +------+      |  |
         Tag        Not                 And          Or    Xor |
       strength 4   3                   2            1      0  |
                    | inner             | left,right |         |
                    +-------------------+------------+---------+
  Xor is the program's.
```

## Code likho

Ek `FilterReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(words) for a text, O(parts) for a photo hai aur extra space O(parts) hai.

Aam galti: `show()` mein `isinstance` ya `instanceof` se poochna ki kise brackets chahiye. Kisi aur ka likha pehla filter bina brackets ke aata hai, aur text ka matlab badal jaata hai.

**Words ka kram reader ko pata ho, aur har filter khud ko jaane.**
