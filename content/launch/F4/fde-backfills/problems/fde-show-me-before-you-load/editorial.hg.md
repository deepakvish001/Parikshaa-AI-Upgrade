## Samasya

**Engineer ko batao ki load kya badlega, bina kuch badle.**

```text
Input
1
{"table": {"HP-12 2023-04-30": {"kwh": 480, "by": "Asha"}, "HP-12 2023-05-31": {"kwh": 530, "by": "Asha"}, "HP-15 2023-04-30": {"kwh": 77, "by": "Tenzin"}}, "sheet": [{"meter": "HP-12", "day": "2023-04-30", "kwh": 480}, {"meter": "HP-12", "day": "2023-05-31", "kwh": 503}, {"meter": "HP-20", "day": "2023-04-30", "kwh": 12}, {"meter": "HP-15", "day": "2023-04-30", "kwh": null}]}

Output
{"preview": {"changed": [["HP-12 2023-05-31", 530, 503]], "kept": 2, "new": ["HP-20 2023-04-30"]}, "touched": false}
```

Sample 1 ki sheet mein chaar rows hain, par sirf ek reading badalti hai aur sirf ek row nayi hai. Baaki do table ko waisa hi chhodti hain.

## Samasya samjho

- `new` aur `changed` load se pehle ki table ko load ke baad ki table se milaate hain.
- `kept` abhi ki table ki rows ginta hai, isliye nayi row usmein kabhi nahi aati.
- `touched` dikhata hai ki asli table ko haath laga ya nahi.

> **Note:** Asli preview ye bhi batayega ki kitni rows chhodi gayin, aur kyun.

## Hal tak pahuncho

### Example 1: ek sheet jo khud ko sudhaarti hai

Table mein HP-5 ke liye 200 hai. Sheet chhote letters mein hp-5 ke liye 260 kehti hai, phir HP-5 ke liye 200. Copy 260 hokar wapas 200 par aati hai. Pehle aur baad barabar hain, isliye `changed` khaali hai aur `kept` 1 hai.

**Kyun ye example?** Sheet ko row by row padhne par aisa badlaav dikhega jo subah kisi ko nahi milega.

### Brute force

Har key ke liye sheet ko ant se dekho aur uski aakhri asli reading dhoondho. Jawab sahi hai, par har key poori sheet padhti hai, aur load ke niyam doosri baar likhne padte hain.

### Optimal

Table ko rows samet copy karo, copy par `load` chalao, phir mukaabla karo. Jo keys sirf copy mein hain wo nayi hain. Jinka `kwh` alag hai wo changed hain, aur baaki kept. Sheet ka ek chakkar aur table ka ek chakkar kaafi hai.

## Code likho

Input padho, `preview` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m)) per case hai aur extra space O(n) hai.

Aam galti: `dict(table)` se copy karna. Bahar ka dict naya hai, par andar ki rows wahi objects hain, isliye dry run asli readings badal deta hai aur phir kehta hai ki kuch nahi badlega.

**Dry run matlab asli run, copy par, aur uske baad mukaabla.**
