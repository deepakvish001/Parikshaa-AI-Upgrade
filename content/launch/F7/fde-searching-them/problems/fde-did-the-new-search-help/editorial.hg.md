## Samasya

**Batao ki har search pehle `k` mein zaroori baaton mein se kitni dhoondhti hai, kiske liye, aur kya kharab hua.**

```text
Input
2
{"questions": [{"id": "Q1", "lang": "hi", "needs": [["C10"]]}, {"id": "Q2", "lang": "en", "needs": [["C20"]]}, {"id": "Q3", "lang": "en", "needs": []}], "before": {"Q1": ["C10", "C30"], "Q2": ["C31", "C32", "C20"], "Q3": ["C30"]}, "after": {"Q1": ["C31", "C32", "C10"], "Q2": ["C20"], "Q3": []}, "k": 2}
{"questions": [{"id": "Q1", "lang": "hi", "needs": []}], "before": {"Q1": []}, "after": {"Q1": ["C10"]}, "k": 3}

Output
{"made_up": [1, 0], "recall": {"all": [50, 50], "en": [0, 100], "hi": [100, 0]}, "worse": ["Q1"]}
{"made_up": [0, 1], "recall": {}, "worse": []}
```

Kul 50 percent hi rehta hai. Har language ki table dikhati hai ki English ne wahi jeeta jo Hindi ne haara, aur `worse` Q1 ka naam leta hai.

## Samasya samjho

- Need apni kisi bhi ek copy se met ho jaati hai.
- Fail hui search khaali result hai, chhodne wala question nahi.
- Bina jawab wale questions alag gine jaate hain: recall unhe dekh hi nahi sakta.

> **Note:** Chaalis asli questions bada badlaav dikhane ke liye kaafi hain, 2 percent ka nahi. Set ko file mein rakho, aur har release se pehle chalao.

## Hal tak pahuncho

### Example 1: teen questions ka set, `k` = 1

Q1 ki do needs hain aur ek met hai, Q2 ki ek need hai aur met hai, Q3 ki koi nahi par use result mila. Recall 3 mein se 2 hai, 67, aur `made_up` ek badhta hai. Questions se ginte to 50 aur 100 ka mean, 75 hota: doosra number, isliye report ko batana hoga ki kaunsa hai.

**Kyun ye example?** Ye dikhata hai ki needs gini jaati hain, questions nahi.

### Brute force

Report ke har group ki needs ikattha karo aur shuru se gino, har search ke liye ek baar. Sahi hai, par har question har language ke liye dekha jaata hai.

### Optimal

Ek pass. Har question ke liye gino ki kitni needs ki koi ID pehle `k` results mein hai, dono searches ke liye. `all` aur language mein jodo, `worse` ke liye dono ginti milao, aur percent aakhir mein nikalo.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R) per case, with R the size of the results and needs hai aur extra space O(L + n) hai.

Aam galti: Kuch bhi sahi mil jaane par question ko hal hua maan lena. Caller ko rakam pata chalti hai, par kaunsa form laana hai ye kabhi nahi.

**Ek average report nahi hoti: dikhao ki kiske liye badla.**
