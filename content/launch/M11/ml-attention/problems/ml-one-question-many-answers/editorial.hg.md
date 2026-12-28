## Samasya

**Ek query se har bolne wale ko score do, scores ko weights mein badlo aur unse values mix karo.**

```text
Input   Output
1       0.090031 0.244728 0.665241
3 2 1   25.752104
1 2
1 0
0 1
1 1
10
20
30
```

Teesri key query se sabse zyada mel khaati hai, score 3, isliye uski value 30 ko lagbhag do tihaai weight milta hai aur mix 25.75 tak chadh jaata hai.

## Samasya samjho

- Keys tay karti hain ki kise suna jaaye; values tay karti hain ki kya suna jaaye. Unke size `d` aur `m` alag ho sakte hain.
- Weights kabhi negative nahi hote aur unka jod 1 hai, isliye mix sabse chhoti aur sabse badi value ke beech rehta hai.
- Softmax ke liye sirf scores ke beech ka farq maayne rakhta hai.

> **Note:** Aam look-up table ek milti hui key ki value deti hai. Ye naram look-up hai: har key thoda thoda milti hai, aur query thodi badle to jawab bhi dheere se badalta hai.

## Hal tak pahuncho

### Example 1: do bolne wale

Query 2 hai aur keys 1 aur 0.5, to scores 2 aur 1 hue. 2 ghatane par 0 aur -1 bache. Unke exp 1 aur 0.3679 hain, jod 1.3679. Weights 0.7311 aur 0.2689. Values 10 aur 50 hon to mix 7.311 + 13.445 = 20.76.

**Kyun ye example?** Isse dikhta hai ki sabse bada score ghatane se weights nahi badalte.

### Brute force

Har bolne wale ka weight nikaalne ke liye uska score baaki sabse milao. 2,000 bolne walon par ye 4,000,000 exp hain, jabki 2,000 kaafi hain.

### Optimal

Keys ki table guna query se saare scores milte hain. Sabse bada score ghatao, taaki sabse bada exp theek 1 ho: kuch overflow nahi hota aur jod kam se kam 1 rehta hai. Jod se divide karo. Weights guna values ki table hi mix hai.

## Code likho

Input padho, `one_answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * (d + m)) hai aur extra space O(n) hai.

Aam galti: Seedhe scores par exp lagana. Chhote examples par chal jaata hai, par score 709 ke paar jaate hi nan deta hai.

**Query aur keys milkar weights banate hain, aur weights values ko mix karte hain.**
