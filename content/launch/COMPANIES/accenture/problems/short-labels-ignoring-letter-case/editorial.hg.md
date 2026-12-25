## Samasya

**Code ko ek letter ke blocks me kaato, case chhod kar aur zyada se zyada 9 lambe, aur har block ka chhota roop likho.**

```text
Input       Output
aaAbBcccc   3abb4c
```

aaA 3 ka ek block hai kyunki case maayne nahi rakhta. bB 2 ka block hai, jo pehle character ko do baar likhta hai. Chaar c letters 4c ban jaate hain.

## Samasya samjho

- Block ka niyam case nahi dekhta, output dekhta hai.
- 9 se lambi run kai blocks deti hai.
- 1 aur 2 wale blocks bina digit ke likhe jaate hain.

> **Note:** Har count ek hi digit hai, isliye chhota roop code se lamba kabhi nahi hota.

## Hal tak pahuncho

### Example 1: mixed case wali ek lambi run

ddDDdddddddE lo. Gyarah letters d hain, phir E. Pehla block nau leta hai aur 9d likha jaata hai. Agla block small d se shuru hota hai aur usme do letters hain, to wo dd hai. Aakhri block E hai. Jawab 9dddE hai.

**Kyun ye example?** Ye 9 ki limit paar karta hai aur dikhata hai ki agla block apna pehla character khud chunta hai.

### Brute force

Ek ek letter lo aur chalu block badhao. Letter badle ya 9 ho jaayein to band karo. Ye pehle se linear hai, aur tez likhaavat ko jaanchne ke liye achha hai.

### Optimal

`i` ko block ke start par aur `j` ko uske aage rakho. `j` tab tak badhao jab tak `j` code ke andar ho, block 9 se chhota ho aur letters lower case me milein. Length `j - i` hai. Teen niyam se likho aur `i = j` karo.

## Code likho

Input padho, `shortLabel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:short-labels-ignoring-letter-c-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: letters ko case ke saath milaana, ya limit bhool kar 12 jaisa count likh dena.

**Do indexes se ek baar me ek block milta hai.**
