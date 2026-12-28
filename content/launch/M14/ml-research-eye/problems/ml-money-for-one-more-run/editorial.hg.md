## Samasya

**Nikalo ki har variant ka ek aur run ship hone wale variant ke asli score ko kitna badhane ki ummeed deta hai, aur kaunsa run per rupaya sabse zyada deta hai.**

```text
Input                      Output
2                          0.00048901 0.12082590
2 1                        2 0.15103238
70.00 1.00 1.00 500 0.00   0.00000000 0.48351274 0.35418569
68.00 3.00 4.00 800 0.00   2 1.20878186
3 1
72.00 0.50 2.00 600 0.00
70.00 0.00 1.00 400 2.00
70.50 1.00 3.00 900 3.00
```

Case 1 mein pehla variant apni jagah tabhi khoyega jab ek noisy run use 2 se neeche kheench de, aur iski sambhavna kam hai: uska gain bahut chhota hai. Doosra variant bahut kam jaana hua hai, isliye uske run ka gain bada hai aur per rupaya bhi wahi jeetta hai.

## Samasya samjho

- Run ki keemat tabhi hai jab wo ship hone wale variant ko badal sake.
- Ek run un saare variants ke beliefs badalta hai jinke saath uska part saajha hai.
- Reading score ki noisy jhalak hai, isliye beliefs reading se kam hilte hain.

> **Note:** Aaj ke best ko chalana bhi sahi ho sakta hai: uske baare mein buri khabar team ko doosre par jaane deti hai.

## Hal tak pahuncho

### Example 1: do variants jinka kuch saajha nahi

m = 70 aur 68 lo, apne spreads 1 aur 3, errors 1 aur 4. Doosre run ka spread sqrt(9 + 16) = 5 hai, isliye uska slope 9 / 5 = 1.8 hai. Lines 70 aur 68 + 1.8·Z ka crossing Z = 1.111 par hai. Wahan φ = 0.2152 aur Φ(−1.111) = 0.1333 hai, isliye gain 1.8 · (0.2152 − 1.111 · 0.1333) = 0.121 hai.

**Kyun ye example?** Ek crossing mein poora formula hai; zyada variants bas aur crossings jodte hain.

### Brute force

Z ki axis ko saare crossings par kaato, lagbhag n²/2, aur har tukde mein sabse upar wali line dhoondho. 400 variants par ye 400 baar hota hai: das billion se zyada steps.

### Optimal

Reading ko expected value plus standard deviation guna Z likho. Gaussian ki conditioning se har naya expected score m_j + b_j·Z hai, ek line. Lines mein sabse badi ek convex tooti line hai. Slope se sort karo aur wahi lines rakho jo kahin upar hain; jab agli line kisi ko bahut jaldi paar kar le to use hata do. Aaj ke best ke upar is tooti line ka average uske konon ka sum hai: slope ka badlaav guna φ(z) − |z|·Φ(−|z|). Har kone par |z| lene se aaj ka best bina bade numbers ghataye hi nikal jaata hai.

## Code likho

Input padho, `next_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 (d + log n)) hai aur extra space O(n d) hai.

Aam galti: Sirf chalaye gaye variant ko hilana. Ho sakta hai aakhir mein uska rishtedaar ship ho.

**Us run ka paisa do jo tumhara mann badal sake, uska nahi jo sabse achha dikhta hai.**
