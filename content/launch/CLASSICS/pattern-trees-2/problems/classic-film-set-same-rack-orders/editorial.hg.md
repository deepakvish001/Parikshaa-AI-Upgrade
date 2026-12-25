## Samasya

**Wahi rack banane wale doosre shooting orders gino, modulo `1000000007`.**

```text
Input       Output
5           5
3 1 5 2 4
```

Aise har order me scene 3 pehle aata hai. Uske baad left jodi 1, 2 apna kram rakhti hai aur right jodi 5, 4 bhi. Left jodi ke liye 4 me se 2 jagah chunte hain, to 6 orders bante hain, yaani 5 doosre.

## Samasya samjho

- Chhote numbers left jaate hain, bade right.
- Har clip apne neeche wali saari clips se pehle lagni chahiye.
- Diya gaya order khud nahi ginte.

> **Note:** Top ke baad alag taraf ki clips aapas me kabhi compare nahi hoti, isliye unka aapsi kram azaad hai.

## Hal tak pahuncho

### Example 1: dono taraf chhoti branch wali ek clip

Order 4, 2, 6, 1, 3 lo. Clip 2 ke neeche 1 aur 3 hain, jo jagah badal sakte hain, to us taraf 2 orders aur 3 clips hain. Right taraf sirf 6 hai. 3 aur 1 clips mix karne ke C(4, 3) = 4 tareeke hain. Total 2 × 1 × 4 = 8, to jawab 7 hai.

**Kyun ye example?** Left taraf ke apne choices hain, to dikhta hai ki andar ki ginti bhi multiply karni padti hai.

### Brute force

Saare orders try karo, har rack banao aur milao. Ye sirf lagbhag 8 clips tak chalta hai, kyunki 100000 clips ke orders gine hi nahi ja sakte.

### Optimal

Har clip par dono taraf ki ginti ko C(a+b, a) se multiply karo. Neeche chalkar rack banane me n squared lag sakta hai, isliye parents ulte kram se nikaalo. Saare numbers ki ek linked list rakho aur clips ko sabse nayi se purani hatao. Hataayi clip ka parent list ka wo padosi hai jo baad me shoot hua. Uske saare bachche pehle hi hat chuke hain, to uski ginti poori hai aur parent me jud sakti hai. Factorials aur unke inverses Fermat theorem se pehle bana lo.

## Code likho

Input padho, `otherOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-film-set-same-rack-ord-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: remainder lene se pehle teen badi values multiply karna.

**Parent pehle, dono taraf kaise bhi mix: mixes ko binomials se gino.**
