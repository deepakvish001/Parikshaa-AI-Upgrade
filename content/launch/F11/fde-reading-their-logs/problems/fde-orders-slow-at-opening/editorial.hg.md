## Samasya

**Pata karo ki slow orders ka time kis step mein jaata hai, aur kaunse orders kabhi bahar nahi aaye.**

```text
Input
1
{"marks": [{"ms": 0, "order": 1, "step": "received"}, {"ms": 1, "order": 1, "step": "risk"}, {"ms": 31, "order": 1, "step": "exchange"}, {"ms": 36, "order": 1, "step": "done"}, {"ms": 40, "order": 2, "step": "received"}, {"ms": 75, "order": 2, "step": "risk"}, {"ms": 95, "order": 2, "step": "exchange"}, {"ms": 995, "order": 2, "step": "done"}], "limit": 100}

Output
{"hanging": [], "parts": [{"ms": 900, "step": "exchange"}, {"ms": 35, "step": "received"}, {"ms": 20, "step": "risk"}], "slow": 1}
```

Sirf order 2 slow hai. Uske 955 ms 35, 20 aur 900 hain, isliye baat exchange step par karni hai.

## Samasya samjho

- Mark kehta hai ki step shuru hua; uska ant order ka agla mark hai.
- Tez orders poori tarah bahar rehte hain.
- Bina `done` wale order ki lambai abhi hai hi nahi, isliye wo alag list mein hai.

> **Note:** Customer ko dono numbers do: kitne orders slow hain, aur unka time kahan jaata hai. Ek ke bina doosra jhagda shuru karta hai.

## Hal tak pahuncho

### Example 1: das tez orders aur ek dheema

Das orders risk mein 30 ms aur exchange mein 5 ms lagate hain. Ek order risk mein 30 aur exchange mein 400. Saare orders mein risk 330 ms hai aur exchange 450, lagbhag barabar. Sirf slow order mein 30 ke saamne 400.

**Kyun ye example?** Wahi log saare orders ke liye dhundhla jawab deta hai aur slow ke liye saaf.

### Brute force

Poore log se har order ke marks nikalo aur step-step jodo. 2000 orders aur 8000 marks mein ye 16,000,000 baar dekhna hai.

### Optimal

Ek pass har mark ko uske order ki list mein daalta hai. Phir har list dekho: aakhri mark batata hai done ya atka, aakhri minus pehla batata hai slow ya nahi. Slow list mein har padosi jodi apna antar pehle wale mark ke step ko deti hai.

## Code likho

Input padho, `slow_parts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Time baad wale step ko dena. Tab exchange ka intezaar uske agle step par likha jaata hai, aur phir galat team ko phone jaata hai.

**Dheeme requests se poocho ki wo kahan the, average se nahi.**
