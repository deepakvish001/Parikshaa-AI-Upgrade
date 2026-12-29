## Samasya

**Sirf wo marks rakho jo kisi source tak le jaate hain, aur unhe us kram mein number do jisme padhne wala unse milta hai.**

```text
Input
1
{"answer": "The fee is Rs 750 [2]. Pay it at the counter [4]. The form is free [2, 9].", "count": 4}

Output
{"answer": "The fee is Rs 750 [1]. Pay it at the counter [2]. The form is free [1].", "sources": [2, 4], "unreal": [9]}
```

Padhne wala pehle source 2 se milta hai, phir source 4 se, isliye wo 1 aur 2 bante hain. 9 kahin nahi le jaata aur `unreal` mein likha jaata hai.

## Samasya samjho

- `sources` page ko batata hai ki jagah 1, 2 par kaunsa purana source dikhana hai.
- `unreal` tumhare log mein jaata hai: jo model marks gadhta hai use aksar behtar prompt chahiye.
- `[see rule 4]` university ne khud likha hai, wo mark nahi hai.

> **Note:** Asli number bas itna kehta hai ki aisa source bheja gaya tha. Source mein wo baat hai ya nahi, ye alag check hai.

## Hal tak pahuncho

### Example 1: mess bill par ek jawab

Count 3, text "Pay by the 5th [3]. Else a fine [1, 8]." Pehle 3 milta hai: wo ab 1 hai. Agle mark mein 1 ban jaata hai 2, aur 8 hat jaata hai. Text `[2]` par khatam hota hai, aur `sources` hai 3, 1.

**Kyun ye example?** Yahan chhote purane number ko bada naya number milta hai, jise laparwahi se badalna bigaad deta.

### Brute force

Ek ek akshar chalo. Har `[` par `]` dhoondho, aur commas ke beech ka har tukda jaancho. Sources ka kram lists mein hai, aur har number ke liye list dobara dekhna dheema hai par ek jawab ke liye theek.

### Optimal

Mark ko ek pattern se batao jo uske pehle ke spaces bhi le. Har mark ke liye ek function galat numbers hatata hai, naya number dekhta ya deta hai, aur naya mark ya kuch nahi lautata hai.

## Code likho

Input padho, `tidy_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Pehle `replace("[2]", "[1]")` aur phir `replace("[1]", "[2]")` chalana. Ab dono baatein ek hi source dikhati hain, aur kisi ko error nahi dikhta.

**Jab purane aur naye numbers ke naam ek jaise hon, to unhe ek ke baad ek kabhi mat badlo.**
