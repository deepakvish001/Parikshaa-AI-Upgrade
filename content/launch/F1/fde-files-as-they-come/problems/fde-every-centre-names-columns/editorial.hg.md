## Samasya

**Table ke columns ko hamare fields se milao, aur use tabhi padho jab milaan pakka ho.**

```text
Input
1
{"names": {"member": ["code"], "litres": ["qty"]}, "header": ["QTY", "Village", " Member "], "rows": [["41", "Rampur", "104"], ["38", "Rampur", "117"]]}

Output
{"missing": [], "rows": [{"litres": "41", "member": "104"}, {"litres": "38", "member": "117"}], "twice": [], "unknown": ["Village"]}
```

Saaf karne par header `qty`, `village`, `member` hai. Pehla `litres` ka jaana hua naam hai, aakhri hamara apna naam hai, aur beech wala unknown hai. Dono fields ka theek ek column hai, isliye dono rows padhi jaati hain.

## Samasya samjho

- `missing` aur `twice` table ko rokte hain, `unknown` nahi.
- `unknown` cell ko waisa hi dikhata hai jaisa type hua, kyunki insaan use dhoondhega.
- Office ki list bhi logon ne type ki hai, isliye wo bhi saaf hoti hai.

> **Note:** Jo nayi spelling insaan maan le wo list mein jud jaati hai. Kuch mahine baad zyadatar tables bina kisi ke dekhe nikal jaati hain.

## Hal tak pahuncho

### Example 1: ek kharaab column wali table

Hamare fields `member` aur `days` hain, aur list mein `No. of days` hai. Header `Member`, `DAYS`, `No of days` hai. Doosra aur teesra cell dono `days` hain. To `twice` mein `days` hai, aur koi row nahi padhi jaati, chahe har field mil gaya ho.

**Kyun ye example?** Yahi wo case hai jahan pehla match lene wala program sahi dikhta hai aur hota nahi.

### Brute force

Har field ke liye header ke har cell ko us field ke har naam se milao. Numbers chhote hain, isliye ye kaafi tez hai, par saaf karna baar baar hota hai.

### Optimal

List ko ek baar ulta karo: saaf naam se field. Header par ek chakkar har column number ko uske field ki list mein ya `unknown` mein daalta hai. In lists ki lambai se `missing` aur `twice` milte hain. Dono khaali hon tabhi table padhi jaati hai.

## Code likho

Input padho, `read_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a + c + r · f) per table hai aur extra space O(a + r · f) hai.

Aam galti: Zyada spellings pakadne ke liye ye dekhna ki header mein jaana hua naam kahin hai ya nahi. Tab `Fat kg` `Fat` ki tarah padha jaata hai, aur members ko galat number se paisa milta hai.

**Galat milaan us table se mehnga hai jo insaan ka intezaar karti hai.**
