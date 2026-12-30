## Samasya

**Servers ka ek type aur ginti chuno, taaki subah ki bheed samaa jaaye, rack me jagah ho aur bill budget me rahe.**

```text
Input
2
{"pupils": 60000, "pages": 6, "minutes": 10, "slots": 4, "types": [{"rps": 200, "price": 14}, {"rps": 500, "price": 30}, {"rps": 2000, "price": 110}], "budget": 62}
{"pupils": 60000, "pages": 6, "minutes": 10, "slots": 1, "types": [{"rps": 200, "price": 14}, {"rps": 500, "price": 30}, {"rps": 2000, "price": 110}], "budget": 115}

Output
{"type": 1, "servers": 2}
busy:ok rack:ok cost:ok
{"type": 2, "servers": 1}
busy:ok rack:ok cost:ok
```

Type 1 ke 2 servers har second 600 requests 60% busy rehkar lete hain, daam 60. 5 chhote servers rack me aate hi nahi.

## Samasya samjho

- Load bheed ke samay ka gina jaata hai, din ka nahi. Wahi pages 24 ghante me faile hote to lagbhag kuch na lagte.
- 70% busy server ke paas thodi aur buri subah ke liye jagah bachi rehti hai.
- Server poora hi kiraye par milta hai, isliye aakhri wala aadha khaali rehkar bhi poora daam leta hai.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhara design chalata hai.

## Hal tak pahuncho

### Example 1: wahi bheed, do daam

Maan lo load har second 210 requests hai. 100 wala server 70 le sakta hai, yaani 3 chahiye; 12 ke hisaab se 36 hue. 1000 wala server 700 le sakta hai, yaani 1 kaafi hai; wo 90 ka hai. Har request ke hisaab se bada sasta hai, 0.09 banaam 0.12. Is load ke liye wo dugne se bhi mehenga hai.

**Kyun ye example?** Har request ka daam tab tak kuch nahi batata jab tak ye na pata ho ki aakhri server kitna bhara hai.

### Brute force

Har type ke liye 1 se 100 tak har ginti aazmana bhi chalega, kyunki ranges bahut chhoti hain.

### Optimal

Har type ke liye ek bhaag, upar round karke, 70% par sabse kam servers deta hai. Usi type ke aur servers sirf bill aur rack bharte hain, isliye koi doosri ginti dekhne layak nahi. Jis type ko rack se zyada jagah chahiye use chhod do. Phir zyada se zyada 5 bill milao aur sabse chhote ko budget se jaancho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(types) hai aur extra space O(1) hai.

Aam galti: Poore din ke ausat se kaam karna. Portal dopahar me soya rehta hai, par use subah 8 baje zinda rehna hai.

**Bheed ke hisaab se gino, har server me jagah chhodo, upar round karo, aur tab daam dekho.**
