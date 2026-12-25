## Samasya

**Har path ke liye wo folders gino jo usse pehle nahi the.**

```text
Input      Output
3          2 1 2
lab/bio
lab/gas
dock/bio
```

Pehla path 2 folders banata hai, doosra lab ko dobara use karke 1, aur teesra 2 kyunki dock naya hai.

## Samasya samjho

- `lab/bio` me folders `lab` aur `lab/bio` hain.
- Order maayne rakhta hai: folder pehle zaroorat wale path ke naam ginta hai.
- Dobara aaya path 0 ka hai.

> **Note:** Path 100 characters se lamba nahi, to har shuruaat kaatna sasta hai.

## Hal tak pahuncho

### Example 1: ek branch badhana

`m/n` phir `m/o/p` lo. Pehla `m` aur `m/n` banata hai, to 2. Doosre ko `m` mil jaata hai, wo `m/o` aur `m/o/p` banata hai, phir 2.

**Kyun ye example?** Isse dikhta hai ki saanjhi shuruaat ek hi baar banti hai.

### Brute force

Folders ki list rakho aur har nayi shuruaat ko sabse milao. Hazaaron folders par ye dheema hota hai.

### Optimal

Har path par chalo. Har `/` ya aakhir par ek folder milta hai: ab tak ka text. Use hash set me dekho; na ho to jodo aur ek gino.

## Code likho

Input padho, `newFolders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:space-station-logbook-new-fold-run]]

Time complexity O(total length · L) hai aur extra space O(total length · L) hai.

Aam galti: sirf folder ka naam rakhna. Tab `dock/bio`, `lab/bio` jaisa lagta hai.

**Paths ke tree me node ka naam us tak ka poora raasta hai.**
