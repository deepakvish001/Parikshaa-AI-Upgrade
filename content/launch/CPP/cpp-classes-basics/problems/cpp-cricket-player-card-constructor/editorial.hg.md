## Samasya

**Kaunsi class naye player ya purane record, dono se sahi player card banati hai?**

```text
Input             Output
2 1               asha 7 1 30
1 asha 7          ravi 0 0 0
2 ravi 120 0 45
1 30
```

Asha zero se shuru karti hai aur ek match aur 30 runs paati hai. Ravi ka jersey 120, 0 ban jaata hai, aur 0 matches hone se uske runs bhi 0 ho jaate hain.

## Samasya samjho

- Line kind `1` do argument wala constructor call karta hai, kind `2` chaar argument wala.
- Dono rules card bante waqt lagte hain, sirf print karte waqt nahi.

> **Note:** zero matches par runs baad ka koi match judne se pehle hi hata diye jaate hain.

## Hal tak pahuncho

### Example 1: aisa purana record jo sach nahi ho sakta

Card ko `("kiran", -3, 0, 20)` milta hai. Jersey 1 se 99 ke bahar hai, isliye 0 store hota hai. Matches 0 hain, isliye runs 20 nahi, 0 store hote hain. Phir 4 ka match 1 match aur 4 runs deta hai.

**Kyun ye example?** jo card 20 rakhta wo ab 24 dikhata, yaani rule ko constructor mein hi lagna chahiye.

### Brute force

Inputs aur baad ke saare scores rakho, phir print karte waqt sab theek karke jodo. Har score ki memory lagti hai aur rules poore program mein bikhar jaate hain.

### Optimal

Ek constructor likho jo chaaron members ko initialiser list mein set kare, dono conditions wahin. Do argument wala constructor `0, 0` ke saath usi ko kaam de deta hai, to rules ek hi baar likhe jaate hain. `play` sirf jodta hai, aur `line` `const` hai kyunki wo kuch nahi badalta.

## Code likho

Ek `PlayerCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: jersey ki sirf upar wali limit check karna, to negative numbers nikal jaate hain.

**Constructor ko object pehle se sahi haalat mein chhodna chahiye.**
