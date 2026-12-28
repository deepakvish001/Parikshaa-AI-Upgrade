## Samasya

**Har species ke liye raat ki awaazon ka log chance sab chhupe moods par jodkar nikalo, aur sabse achhi species batao.**

```text
Input           Output
2               -1.642478 -1.427116 1
2 2 2 3         impossible -1
0.5000 0.5000
0.9000 0.1000
0.2000 0.8000
0.8000 0.2000
0.3000 0.7000
1.0000 0.0000
0.5000 0.5000
0.5000 0.5000
0.6000 0.4000
0.6000 0.4000
0 -1 1
1 1 2 2
1.0000
1.0000
1.0000 0.0000
0 1
```

Awaaz 0 ke baad species 0 ke totals 0.4 aur 0.15 hain. Khoya hua minute unhe milakar 0.39 aur 0.16 karta hai. Aakhri minute phir milata aur guna karta hai, aur sum 0.1935 hai, jiska log -1.642478 hai. Species 1 ka 0.24 hai, isliye wahi behtar hai.

## Samasya samjho

- Khoye minute mein mood badalta hai par `emit` factor nahi hota.
- `impossible` ka matlab theek 0 hai, sirf bahut chhota nahi.

> **Note:** Speech, handwriting aur gene dhoondhne wale programs sequence ko isi tarah score karte hain.

## Hal tak pahuncho

### Example 1: ek mood jo wapas aata hai

Do moods kabhi nahi badalte, dono ka start 0.5 hai. Mood 0 awaaz 0 ko 0.9 se deta hai aur awaaz 1 kabhi nahi; mood 1 unhe 0.1 aur 0.9 se deta hai. Awaazon 0, 0, 1 par totals 0.45 aur 0.05, phir 0.405 aur 0.005, phir 0 aur 0.0045 hain. Chance 0.0045 hai.

**Kyun ye example?** Jo mood bekaar lag raha tha, poora jawab usi mein hai.

### Brute force

Moods ki sab lists ginne mein `S` ki power `n` steps lagte hain. Exact whole numbers mein steps kam hain, par wo 160,000 digits tak badhte hain.

### Optimal

Ek hi mood par khatam hone wali lists ka aage ka hisaab ek hai, isliye har mood ka ek total kaafi hai: `trans` se milao, `emit` se guna karo. Log mein guna jod ban jaata hai. Log ke andar jodne ke liye sabse bada term $m$ bahar nikalo: $\log \sum e^{x} = m + \log \sum e^{x - m}$.

## Code likho

Input padho, `night_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K n S^2) hai aur extra space O(K S^2) hai.

Aam galti: Har minute totals ko 1 par rescale karna zyadatar models ke liye theek hai. Jab moods mushkil se milte hain, ek hissa float ki seema se neeche gir sakta hai, aur baad ki awaaz ko wahi hissa chahiye hota hai.

**Har mood ka ek total, log mein rakha hua, saari chhupi kahaniyan jod deta hai.**
