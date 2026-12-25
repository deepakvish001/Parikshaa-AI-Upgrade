## Samasya

**Do sorted chains ko ek chain kaise banayein, jisme barabar round par express pehle aaye?**

```text
Input     Output
3 1 4 6   1 4 4 5 6
2 4 5     1 4 2 5 3
```

Round 1 sirf morning chain mein hai. Round 4 dono mein hai, isliye express ka tag 4 tag 2 se pehle jaata hai. Phir express ka round 5, phir round 6.

## Samasya samjho

- Dono chains pehle se `round` ke hisaab se sorted hain.
- Tags batate hain ki kaunsi chitthi kahan hai, isliye tie rule output mein dikhta hai.
- Khaali chain bas `NULL` hai.

> **Note:** koi naya node nahi banta; purane nodes bas alag tarah se judte hain.

## Hal tak pahuncho

### Example 1: shuru mein hi tie

Morning mein rounds 2, 3 hain aur express mein 2. Dono ke front 2 hain, tie express jeetta hai, to uska node head banta hai. Express ab khaali hai, isliye poori morning chain, 2 phir 3, ek assignment se jud jaati hai.

**Kyun ye example?** isme tie rule aur ek chain ka khatam hona dono saath dikhte hain.

### Brute force

Har node array mein daalo, round se sort karo, tie par express pehle, har chain ka apna order bachate hue, phir dobara jodo. Ye is baat ka fayda nahi uthata ki chains sorted hain, aur extra memory leta hai.

### Optimal

Answer ki agli chitthi hamesha dono front nodes mein se ek hoti hai. `struct node **end` rakho, yaani wo link jo node ka wait kar raha hai. Morning ka round sach mein chhota ho to morning node wahan likho aur morning chain mein aage badho; warna express node lo. `end` ko chune hue node ke `next` par le jao. Ek chain khatam ho jaye to doosri pehle se sorted aur judi hai, ek assignment use jod deta hai. Kaam linear hai.

## Code likho

Input padho, `join_chains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: comparison mein `<=` lagana, jisse tie par morning chitthi pehle aa jaati hai.

**Aakhri link ka pointer pehle node ka special case khatam kar deta hai.**
