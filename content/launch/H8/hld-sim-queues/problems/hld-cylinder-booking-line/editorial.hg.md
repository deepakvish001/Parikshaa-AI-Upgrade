## Samasya

**Agents aur sabse lambi queue aise chuno ki kam callers mana hon, koi zyada na ruke, aur daam budget me aaye.**

```text
Input
2
{"calls": [4, 20, 10, 2, 4], "per_worker": 2, "limit": 2, "max_refused": 10, "worker_price": 50, "line_price": 10, "budget": 380}
{"calls": [4, 20, 10, 2, 4], "per_worker": 2, "limit": 2, "max_refused": 10, "worker_price": 50, "line_price": 10, "budget": 370}

Output
{"workers": 4, "queue_limit": 18}
refused:ok wait:ok cost:ok
null
no design
```

4 agents aur 18 lines 40 me se theek 4 callers ko mana karte hain. 3 agents ke saath refusals ke liye kaafi lambi queue zyada der rukwaati.

## Samasya samjho

- Queue limit un callers ko bhi ginti hai jo isi minute me nipat jaayenge, kyunki aana pehle hota hai aur kaam baad me.
- Mana kiya gaya caller intezaar nahi karta. Chhoti queue apne andar ke logon ko bachati hai.
- Mana hone ka hissa poore din par dekha jaata hai, isliye ek bura minute use poora kha sakta hai.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design ke saath wahi din chalata hai.

## Hal tak pahuncho

### Example 1: lambi queue se kya badalta hai

Maan lo ek minute me 30 callers aate hain aur ek minute me 5 nipat sakte hain. 10 lines ho to 20 mana hote hain aur aakhri 1 minute rukta hai. 30 lines ho to koi mana nahi hota, par aakhri 5 minute rukta hai.

**Kyun ye example?** Agents wahi hain, par nakaami do alag kism ki hai. Queue sirf ye chunti hai ki kaun si milegi.

### Brute force

Agents ki 100 gintiyan guna 500 lambaiyan, yaani ek case me 50,000 design, har ek 60 minute tak ka din.

### Optimal

Agents tay kar do. Lambi queue kam callers ko mana karti hai, par mehengi hai aur aakhri caller ko zyada rokti hai. Isliye in agents ke liye ek hi lambai maayne rakhti hai: sabse chhoti jo kaafi kam ko mana kare. Aadha-aadha karne se wo 9 runs me milti hai. Tab bhi intezaar zyada ho to itne agents se kaam nahi hoga. Agents ki har ginti ke liye yahi karo aur sabse sasta joda rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(workers · minutes · log(queue_limit)) hai aur extra space O(1) hai.

Aam galti: Agents ki us pehli ginti par ruk jaana jo tik jaaye. Agla agent queue ko jaldi khaali karta hai, isliye kam lines chahiye, aur lines mehengi hon to paise bachte hain.

**Queue burst ko samay me aage khiskati hai; wo agents ki jagah nahi le sakti, aur uski limit chunti hai ki mana karna hai ya rukwana hai.**
