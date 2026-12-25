## Samasya

**Har bundle ke liye ek thread saath saath chala kar totals bundle ke order mein kaise return karein?**

```text
Input        Output
3            90 70 60
2 40 50      220
1 70
3 10 20 30
```

Teeno totals 90, 70 aur 60 hain. Ye bundles ke order mein hain, chahe teesre bundle wala teacher pehle khatam kare, aur inka sum 220 hai.

## Samasya samjho

- Saare teachers ek saath kaam kar rahe hone chahiye: `check` tab tak rukta hai jab tak sab start na ho jaayein.
- Khatam hone ka order tumhare haath mein nahi hai, isliye list ka order us par nahi tikna chahiye.

> **Note:** `start` thread shuru karke turant laut aata hai; `join` us thread ke khatam hone tak rukta hai.

## Hal tak pahuncho

### Example 1: do teachers, doosra tez

Do bundles lo jinke totals 12 aur 8 hain. Hum do khali jagah wali list aur do threads banate hain. Dono ko start karte hain. Doosra teacher pehle khatam karke jagah 1 mein 8 likhta hai. Baad mein pehla jagah 0 mein 12 likhta hai. Dono join ke baad hi hum `[12, 8]` return karte hain.

**Kyun ye example?** tez thread ne pehle likha, phir bhi wo list mein doosre number par hai.

### Brute force

Ek ke baad ek bundle ke liye `check` call karo, ya thread start karke turant join karo. Jod wahi hai, par ek time par ek hi teacher kaam karta hai, aur yahan `check` baaki logon ka hamesha wait karta reh jaata.

### Optimal

Result list mein har bundle ke liye ek jagah banao. Har index ke liye ek thread banao, jiska chhota function apni value usi index par rakhta hai. Ek loop mein sabko start karo. Doosre loop mein sabko join karo. Aakhri join ke baad har jagah bhar chuki hai, isliye list return karna safe hai. Lock ki zaroorat nahi, kyunki do threads ek jagah par nahi likhte.

## Code likho

Input padho, `check_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total sheets) hai aur extra space O(n) hai.

Aam galti: `t.start()` aur `t.join()` ek hi loop mein likhna, jisse threads ek ek karke chalte hain; ya results append karna, jisse khatam hone ka order reh jaata hai.

**Sabko start karo, sabko join karo, aur har thread ko uski apni jagah do.**
