## Samasya

**Sabse chhota expected bill nikalo: bina test ke, pehle se tay ki hui tests ki list ke saath, aur ek ek karke chune tests ke saath.**

```text
Input   Output
2       20.000000 15.200000 15.200000
2 2 1   30.000000 30.000000 30.000000
80 20
0 100
30 30
4 2
90 10
20 80
2 2 0
50 50
0 100
30 30
```

Sample 1 ke case 1 mein test 4 ka hai aur action ki cost ko 20 se 11.2 par laata hai, isliye lena faayde ka hai: 15.2.

## Samasya samjho

- Price bill ka hissa hai, chahe reading se kuch na badle.
- `stepwise` kabhi `listed` se bura nahi, aur `listed` kabhi `now` se bura nahi.
- Chance 0 wali reading se 0 se division nahi hona chahiye.

> **Note:** Do tests akele bekaar aur saath mein anmol ho sakte hain. Jo niyam test tabhi kharide jab turant faayda ho, wo unhe chhod dega.

## Hal tak pahuncho

### Example 1: test ke baad test

Maano pehla test 0.3 baar shak wala case chhodta hai jiski cost 40 hai, aur 10 ka doosra test use 20 par laata hai. Bina divide kiye ye 12 ke saamne 6 + 3 hai. Doosra test sirf wahin liya jaata hai, isliye uska price 3 ginta hai, 10 nahi.

**Kyun ye example?** Isse dikhta hai ki price ko branch ke chance se kyun guna karte hain.

### Brute force

Har reading ke baad ke asli chances ke saath plans ka poora tree follow karo. Wahi readings doosre order mein dobara nikaali jaati hain, jo m factorial ki tarah badhta hai.

### Optimal

Situation readings ka set hai, isliye har test ke liye `O + 1` jagah wala table sabko rakh leta hai. Har cell mein prior guna likelihoods rakho. Uska sabse achha action sabse chhota weighted sum hai. Phir zyada tests wale cells se kam ki taraf jao: cell chhota wala leta hai, action ya kisi test ke liye price guna cell ka chance plus uski readings ke cells ka sum. List ke liye un cells ki action cost jodo jinme theek wahi tests padhe gaye.

## Code likho

Input padho, `plan_costs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((O + 1)^m (A S + m^2)) hai aur extra space O((O + 1)^m S) hai.

Aam galti: Test ko sirf theek agle action par asar se parakhna. Aage badh paane ka bhi mol hai.

**Divide mat karo, to saari branches seedhe jud jaati hain.**
