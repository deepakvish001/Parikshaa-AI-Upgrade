## Samasya

**Theek k downhill rounds chuno jinme koi field common na ho aur total profit sabse bada ho.**

```text
Input        Output
5 2          18
3 4 5 6 -2
1 1 2 2
```

Rounds 1, 2, 4 (profit 13) aur 3 (profit 5) milke 18 dete hain. Field 5 se sirf 2 ka nuksaan hota.

## Samasya samjho

- Round ek path hai jo kisi field se uske neeche wale field tak jaata hai.
- Theek `k` rounds chahiye, chahe kuch me nuksaan ho.
- Jo fields kisi round me nahi, wo kuch nahi jodte.

> **Note:** Ginti k hi ise mushkil banati hai. Ginti wali table n guna k ki hoti hai.

## Hal tak pahuncho

### Example 1: ek chhota fork

Field 1 ka profit 2 lo aur uske do children 6 aur 7. Ek round me 1 aur 7 wala child lo, 9 milta hai. Do rounds me 1 aur 7, phir 6 akela, 15 milta hai. Teen me har field akela, phir bhi 15. Har round ka extra profit 9, phir 6, phir 0 hai.

**Kyun ye example?** Isse dikhta hai ki har naya round pichhle se zyada nahi jodta.

### Brute force

Har field ka har role try karo aur k starts wale rakho. Ye exponential hai. Ginti wala tree DP karib n guna k steps leta hai, yahan 2.5 billion.

### Optimal

Best profit rounds ki ginti me concave hai. To har round par fee lagao aur ginti hata do. Aakhri field se pehle tak chalte hue har subtree ka best aur is field se shuru hone wale round ka best rakho: apna profit, children ke best ka sum, aur ya to nayi fee ya ek child ke through sabse accha extension. Sabse chhoti fee binary search karo jiske sabse kam rounds k se zyada na ho. Jawab score plus fee guna k hai.

## Code likho

Input padho, `bestRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:downhill-weeding-rounds-exactl-run]]

Time complexity O(n log S), S is the range of the fee hai aur extra space O(n) hai.

Aam galti: fee guna k ki jagah fee guna mile hue rounds jodna.

**Jab theek k ko store karna mehenga ho, to ek unit ki keemat lagao aur keemat search karo.**
