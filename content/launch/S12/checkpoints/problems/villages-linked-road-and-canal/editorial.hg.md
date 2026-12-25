## Samasya

**Har naye link ke baad wo jode gino jo sadak se bhi aur nahar se bhi jude hon.**

```text
Input   Output
4 4     0
1 1 2   1
2 1 2   1
2 3 4   2
1 3 4
```

Pehla twin jodaa tab banta hai jab 1 aur 2 ke paas dono link ho jaate hain, doosra jab 3 aur 4 ke paas.

## Samasya samjho

- Jodaa twin tabhi hai jab dono gaon ka sadak group same ho aur nahar group bhi same.
- Link sirf judte hain, to groups sirf milte hain.
- Ek network ka merge sirf le jaaye gaye hisse ke labels badalta hai.

> **Note:** Groups ke alawa bas label-jode se gaon ki ginti wali ek map rakhni hai.

## Hal tak pahuncho

### Example 1: ek merge jo kai jode jodta hai

Gaon 1 se 4 sab nahar se jude lo, aur sadak 1-2 aur 3-4. Twin jode 2 hain. Sadak 2-3 jodo. Ab chaaron ke dono labels same hain, to 6 jode hain: merge ne 4 jode.

**Kyun ye example?** Ek link kai twin jode bana sakta hai, to sirf uske do sire check karna galat hai.

### Brute force

Har din ke baad dono groupings dobara banakar gino. Ye 50000 din guna 100000 kaam, yaani lagbhag 5 billion steps hai.

### Optimal

Har network me har group ka label aur member list rakho. Jab sadak do sadak groups jodti hai, to chhota group lo. Uske har gaon ko purane label-jode se nikaalo aur utne jode ghatao jitne gaon wahan bache; use naya sadak label do; naye label-jode me daalo aur utne jode jodo jitne gaon pehle se wahan hain. Gaon tabhi hilta hai jab uska group kam se kam do guna hota hai, to har network me wo lagbhag 16 baar se zyada nahi hilta.

## Code likho

Input padho, `linkedPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:villages-linked-road-and-canal-run]]

Time complexity O((n log n + q)) hai aur extra space O(n log n) hai.

Aam galti: jo group doosre number par aaya usi ko le jaana. Lambi chain par ye quadratic time leta hai.

**Jab do groupings ko ek saath maanna ho, to label-jode se gino aur chhote ko bade me milao.**
