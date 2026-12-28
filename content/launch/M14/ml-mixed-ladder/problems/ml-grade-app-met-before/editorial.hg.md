## Samasya

**Pata karo ki kitni jaanchi hui sheets un students ki hain jinhe app pehle se jaanta tha, aur baaki par wo kitna achha hai.**

```text
Input            Output
1                0.400000 0.800000 0.666667
4 5
11 12 13 12
11 12 40 41 41
3 2 1 0 2
3 2 1 1 2
```

Paanch mein do sheets jaane hue students ki hain, paanch mein chaar guess sahi hain, aur teen nayi mein do.

## Samasya samjho

- `built_ids` mein ek student kai baar aa sakta hai; isse kuch nahi badalta.
- Hisse sheets ginte hain, isliye do sheets wala student do baar gina jaata hai.
- Koi naya student na ho to teesra number `-1` hai.

> **Note:** Sheets ko yun hi baantne se fayda nahi hota. Ek student ki do sheets milti julti hain, isliye baantna student ke hisaab se hona chahiye.

## Hal tak pahuncho

### Example 1: shaam ka chhota batch

App student 7 se mil chuka hai. Jaanchi hui sheets 7, 7, 8 aur 9 ki hain, aur guesses sahi, sahi, galat, sahi. App 4 mein 2 sheets jaanta hai, 0.5. Saari sheets par 4 mein 3 sahi, 0.75. Naye students par 2 mein 1 sahi, 0.5.

**Kyun ye example?** Achha total sirf us student ki do sheets se aata hai jise app yaad rakhta hai.

### Brute force

Har jaanchi hui sheet ke liye saari purani sheets dekho. Dono 30,000 hon to ye 900 million comparisons hain.

### Optimal

Ek hi baar mein saari sheets ke liye poochho ki student number `built_ids` mein hai ya nahi; `np.isin` sort karke jaldi jawab deta hai. In nishaanon ka average pehla number hai. `truth == guess` ka average doosra hai. Teesre ke liye sirf bina nishaan wali entries rakho aur unka average lo, pehle ye dekh kar ki koi bachi hai.

## Code likho

Input padho, `honest_check` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((k + n) log k) hai aur extra space O(k + n) hai.

Aam galti: Jaani hui sheets ko galat maan lena aur phir bhi sabki ginti se divide karna. Unhe neeche ki ginti se bhi hatna chahiye.

**Imaandaar jaanch sirf un logon par hoti hai jinse model kabhi nahi mila.**
