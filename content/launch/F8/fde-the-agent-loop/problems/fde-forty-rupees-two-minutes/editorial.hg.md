## Samasya

**Chaalis rupaye aur do minute mein jitne kaam ke steps ho sakein karo, aur plan likhne layak hamesha bachao.**

```text
Input
1
{"budget": 4000, "deadline": 120, "closing": {"most_paise": 500, "most_seconds": 20}, "start": 0, "steps": [{"name": "hotel prices", "most_paise": 2500, "most_seconds": 40, "paise": 1200, "seconds": 25}, {"name": "train times", "most_paise": 2300, "most_seconds": 30, "paise": 2300, "seconds": 30}]}

Output
{"closed": [55], "did": ["hotel prices", "train times"], "returned": {"left_out": [], "spent": 3500}}
```

Hotel prices ke baad 1200 paise lage hain. Train times mein 2300 tak aur closing mein 500 tak lag sakte hain, kul theek 4000, isliye step hota hai aur closing second 55 par shuru hoti hai.

## Samasya samjho

- Step se pehle sirf uska sabse zyada pata hota hai, baad mein asli charge.
- Closing pehle pal se budget ka hissa hai.
- Bill na aana free step nahi hai.

> **Note:** Maalik ko `left_out` hafte ki report mein dikhta hai. Agar wahan roz `time` likha hai, to tez suppliers se fayda hoga, zyada paise se nahi.

## Hal tak pahuncho

### Example 1: desert trip ka wait karta visitor

Budget 1000, closing 200. Zyada se zyada 600 ka step aa jaata hai aur 100 lagte hain. 750 tak ka step nahi aata: 100 + 750 + 200 matlab 1050. 700 tak ka step theek barabar aata hai.

**Kyun ye example?** Ye dikhata hai ki bacha hua paisa wapas aata hai, aur theek limit bhi.

### Brute force

Har step ke liye usse pehle ke saare steps ke paise aur seconds phir se jodo. Ye sahi hai aur check karna aasaan hai, par unhi steps par baar baar chalta hai.

### Optimal

Shuru mein hi dono limits se closing hata do. Phir steps par ek baar chalo: `spent` aur step ke sabse zyada ka jod paise se milao, aur ghadi aur uske sabse zyada ka jod time se. Dono aayein to karo aur asli charge jodo. Ant mein close karo.

## Code likho

Input padho, `run_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(1) beside the answer hai.

Aam galti: Har step ke baad `spent < budget` dekhna. Limit tab dikhti hai jab toot chuki hoti hai, aur plan ke liye kuch nahi bachta.

**Pehla paisa kharch karne se pehle achhe ant ka kharcha alag rakh do.**
