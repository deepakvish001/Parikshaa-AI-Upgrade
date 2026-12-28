## Samasya

**Rule maanne wala sabse likely number, uske chance ka log, aur rule maanne wale saare numbers mein uska hissa nikalo.**

```text
Input                       Output
1                           21 -1.272966 0.608696
2 3 0
1 1
0 0.6 0.4 0 0 0 0 0 0 0
0 0.7 0.2 0 0 0.1 0 0 0 0
```

Sabse likely digits 1 aur 1 rule todte hain. 12, 15 aur 21 mein aakhri ka chance 0.46 mein se 0.28 hai.

## Samasya samjho

- Chance 0 wala digit kabhi nahi aa sakta.
- Number apne shuru ke zeros rakhta hai aur usme hamesha `n` digits hote hain.
- Sureness sirf possible numbers ko compare karti hai, isliye saada chance chhota ho tab bhi wo badi ho sakti hai.

> **Note:** Yahi table us language model ko raasta dikhati hai jise sahi dates ya codes likhne hain: state wo hai jo rule ko abhi chahiye, ab tak ka poora text nahi.

## Hal tak pahuncho

### Example 1: do jagahein, m = 2

Weights 1 aur 1, remainder 0. Jagah 1 par 4 chance 0.6 se aur 5 chance 0.4 se, jagah 2 par 3 chance 0.9 se aur 8 chance 0.1 se. Jagah 2 se aage remainder 1 ka best 0.9 aur remainder 0 ka 0.1 hai. Digit 4 ko remainder 0 chahiye: 0.06. Digit 5 ko 1: 0.36. Number 53 hai, sureness 0.36 / 0.42 = 0.857.

**Kyun ye example?** Kam likely pehla digit jeetta hai kyunki wo doosri jagah ko uska achha digit rakhne deta hai.

### Brute force

Saare numbers likho. Har jagah 10 digits hon to 12 jagahon par hi das lakh guna das lakh numbers hain, aur yahan 200 jagahein ho sakti hain.

### Optimal

Chune hue hisse ka sirf remainder baaki ke liye matter karta hai. Aakhri jagah se peeche har remainder ka sabse achha log chance rakho; digit table ko weight guna digit se ghumata hai. Phir aage chalo aur sabse chhota digit lo jo best value banaye rakhe. Log-sums wali doosri table saare possible numbers ka kul deti hai.

## Code likho

Input padho, `read_roll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(10 · n · m) hai aur extra space O(n · m) hai.

Aam galti: Saade chances multiply karna. 200 jagahon par 0.001 ka chance us sabse chhote number se bhi bahut neeche hai jo computer rakh sakta hai.

**Remainder yaad rakho, number nahi.**
