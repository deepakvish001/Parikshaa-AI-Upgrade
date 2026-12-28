## Samasya

**Ek logistic model ko chhote batches par train karo, diye hue kram mein jo har pass mein aage se shuru hota hai, aur har pass ke baad saare plots ka loss batao.**

```text
Input            Output
1                0.365049482 0.289327739
4 1 2 2 1 1.00   -0.192186686 1.331987917
2 0 3 1
1.000 1
-1.000 0
2.000 1
0.000 0
```

Kul chaar steps hote hain, har pass mein do. Doosre ke baad chaaron plots ka loss 0.365049 hai, chauthe ke baad 0.289328, aur model base -0.192187 aur weight 1.331988 par khatam hota hai.

## Samasya samjho

- Shift pass ki shuruaat ko khiskata hai, isliye har pass mein batches ke plots alag hote hain.
- Chhote batch ka mean uske apne plots par hota hai.
- Loss saare plots par liya jaata hai, sirf aakhri batch par nahi.

> **Note:** Ek step mein loss badh bhi sakta hai, kyunki batch sirf apne plots ke liye khinchta hai. Poore passes mein wo girta hai, agar rate bahut bada na ho.

## Hal tak pahuncho

### Example 1: teen plots, do ke batches

Order 0, 1, 2 hai aur shift 1. Pass 0 ke batches 0, 1 aur 2 hain. Pass 1 jagah 1 se shuru hota hai: batches 1, 2 aur 0. Pass 2 jagah 2 se: 2, 0 aur 1. Pass 3 mein pehla kram wapas aata hai.

**Kyun ye example?** Har plot ek baar akela rehta hai, isliye kisi ek plot ko hamesha apna alag batch nahi milta.

### Brute force

Plots aur clues par seedhe loops wahi numbers dete hain. Limits par steps ke liye 24 million multiplications hain aur losses ke liye bhi utne hi, seedhe Python mein bahut dheema.

### Optimal

Order ko `np.roll` se minus `e * shift % n` ghumao. Us par `batch` ki chhalaang se chalo aur slice ki rows lo. Ek product batch ke saare scores deta hai, misses chances minus results hain, aur ek aur product saare weights ke khinchav deta hai. `len(rows)` se bhaag karo. Pass ke baad saari rows par ek product loss deta hai.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d passes) hai aur extra space O(n + batch d) hai.

Aam galti: Aakhri slice ko bhi `batch` se bhaag karna. 5 plots aur 4 ke batches hon to aakhri plot apni taakat ke ek chauthai se hi khinchta hai.

**Pehle chances, phir sabke liye ek step, us ginti se bhaag karke jo batch mein sach mein hai.**
