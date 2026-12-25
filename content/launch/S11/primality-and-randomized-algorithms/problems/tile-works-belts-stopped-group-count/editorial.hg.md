## Samasya

**Har din k di gayi belts hatane ke baad bache connected groups gino.**

```text
Input     Output
5 5 4     1
1 2       2
2 3       2
3 4       3
4 1
4 5
1 1
2 1 3
1 5
3 1 2 5
```

Ring ki ek belt hatane se path bachta hai. Ring ki do belts use do arcs me kaat deti hain. Belt 5 machine 5 ka akela raasta hai. 1, 2, 5 hatane se machines 1, 3, 4 judi rehti hain, aur 2 aur 5 akeli.

## Samasya samjho

- Belts har raat wapas aa jaati hain, to din independent hain.
- Self belts kabhi kuch nahi todti.
- Jawab zyada se zyada k + 1 hai.

> **Note:** k chhota hai par din bahut hain, isliye har din poore graph par nahi chal sakte.

## Hal tak pahuncho

### Example 1: ek machine ke teen belts

Square 1, 2, 3, 4 aur ek diagonal 1-3. Machine 1 ki teeno belts roko. Unke labels ka XOR zero hai, par koi bhi do independent hain, to rank 2 aur groups 1 + 3 - 2 = 2.

**Kyun ye example?** Yahan koi ek belt ya jodi kuch nahi kaat-ti; sirf teeno milkar.

### Brute force

Har din chalu belts par search karke groups gino. Ye q guna (n + m), karib 7·10^8 hai.

### Optimal

Koi bhi spanning tree banao. Baaki har belt ko random 60-bit label do. Har tree belt ka label un baaki belts ke labels ka XOR hai jinke loop me wo aati hai; dono siron par XOR daal kar neeche se upar nikalta hai. Tab jo belt set theek kisi machine set ki border hai uska XOR zero hota hai, baaki ka nahi, bas bahut chhote chance ke siva. Band belts ke andar wali borders ka space groups - 1 dimension ka hai, aur wo k minus band labels ke rank ke barabar hai. Isliye groups = 1 + k - rank, XOR wale Gaussian elimination se.

## Code likho

Input padho, `countGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tile-works-belts-stopped-group-run]]

Time complexity O(n + m + sum of k · 60) hai aur extra space O(n + m) hai.

Aam galti: sirf zero labels aur barabar jodiyan dekhna. Teen ya zyada belts dependent ho sakti hain jabki koi bhi do na hon.

**Random labels connectivity ke sawaal ko linear dependence ka sawaal bana dete hain.**
