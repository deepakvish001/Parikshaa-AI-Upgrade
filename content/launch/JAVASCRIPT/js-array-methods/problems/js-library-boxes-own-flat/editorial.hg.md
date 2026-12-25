## Samasya

**`flat` aur `flatMap` har corner case ke saath khud kaise likhein?**

```text
Input                       Output
3                           [1,2,[3]] [1,_,[2,_,[3]],[]]
flat - [1,_,[2,_,[3]],[]]   [ab,cd] [ab,[[cd],_]]
flat inf [ab,[[cd],_]]      [4,0,[ab,2],3] [4,_,ab,3]
map [4,_,ab,3]
```

Sample 1 ki pehli call mein depth nahi hai, isliye ek dibba khulta hai aur `[3]` band rehta hai. Doosri call sab khol deti hai. Teesri har bhari jagah ko value ya chhote array mein badal kar unhe ek baar kholti hai.

## Samasya samjho

- Hole wahin chhootta hai jahan walk jaata hai; band dibba apne holes rakhta hai.
- Bache levels ek raaste ke hain, isliye saath saath rakhe do dibbon ko same number milta hai.

> **Note:** "diya nahi" matlab 1, par 0 matlab 0.

## Hal tak pahuncho

### Example 1: dibbe ke andar dibba

`[[6,[8]],_,9]` ko depth 1 se lo. Pehli jagah array hai aur ek level bacha hai, to use 0 bache levels se chalo: 6 push hota hai, aur `[8]` poora push hota hai. Agli jagah hole hai, chhodo. Phir 9 push karo. Result `[6,[8],9]` hai. Depth 2 par andar wala dibba bhi khulta.

**Kyun ye example?** isme khulne wala dibba, na khulne wala dibba aur ek hole hai.

### Brute force

Aise passes chalao jo ek baar mein ek level kholein, jab tak depth khatam na ho ya kuch na khule. Sahi hai, par har level ke liye poora array copy hota hai.

### Optimal

Ek helper ek dibba aur bache levels leta hai aur shared result mein push karta hai. Index se loop chalta hai aur `i in box` false ho to skip. `left > 0` wala array `left - 1` se chala jaata hai; baaki sab push. `Infinity - 1` bhi `Infinity` hai, isliye alag case nahi chahiye. `myFlatMap` bhari jagahon ko map karke ek list banata hai aur us par 1 ke saath `myFlat` chalata hai.

## Code likho

Input padho, `myFlat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size) hai aur extra space O(size) hai.

Aam galti: `depth || 1` likhna, jo jaan boojh kar diye 0 ko 1 bana deta hai.

**Har call mein levels ko nayi value ki tarah neeche le jao, aur holes ko ginna hi mat.**
