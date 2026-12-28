## Samasya

**Har loan ke liye saare trees ke jawab jodo, ek baar vote ginkar aur ek baar chances ke mean se.**

```text
Input           Output
1               0 1 0.583333
3 2 2           1 1 0.666667
0.6000 0.4000
0.2000 0.8000
0.5500 0.4500
0.5000 0.5000
0.1000 0.9000
0.3000 0.7000
```

Do trees class 0 ki taraf bas thoda jhuke hain aur ek tree class 1 par lagbhag pakka hai, isliye vote 0 kehte hain aur mean, 0.583333, 1 kehta hai.

## Samasya samjho

- Pehla axis tree hai, doosra loan, teesra class.
- Tree ka vote bas ek class number hai; wo kitna pakka tha, ye kho jaata hai.
- Teeno tarah ke tie mein sabse chhota class number jeetta hai.

> **Note:** Mean yaad rakhta hai ki har tree kitna pakka hai, isliye wo kaam ka chance bhi deta hai. Votes ko ek ajeeb tree aasani se nahi bigaad pata.

## Hal tak pahuncho

### Example 1: dukaan ka loan aur paanch trees

"Lautayega" ke chances 0.6, 0.6, 0.6, 0.1 aur 0.1 hain, baaki "nahi" ka hai. Votes: 3 ke saamne 2, yaani "lautayega". Mean 2.0 / 5 = 0.4 hai, isliye mean "nahi" kehta hai.

**Kyun ye example?** Koi chance ajeeb nahi hai, phir bhi dono jawab alag hain; isse dikhta hai ki vote kya phenk deta hai.

### Brute force

Loans, trees aur classes par loop chalao aur jod ki do lists rakho. Ye sahi hai, par 100,000 tak numbers mein se har ek par ek Python step lagta hai.

### Optimal

Poore axes par kaam karo. Class axis par sabse badi jagah se votes ka table milta hai, har tree ki ek row. Us table ko har class number se milao aur trees ke saath jodo: ye vote ki ginti hai. Trees par mean doosra table deta hai. Dono tables mein pehli sabse badi jagah tie jeetti hai; means ke liye chhoti chhoot rakho.

## Code likho

Input padho, `forest_votes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T n C) hai aur extra space O(T n + n C) hai.

Aam galti: Class numbers ka hi mean le lena. Class sirf naam hai, aur class 0 aur class 2 ka mean class 1 nahi hota.

**Pehle chuno phir gino, ya pehle mean lo phir chuno: kram badalne se jawab badalta hai.**
