## Samasya

**Aawaazein batch batch karke padho, har batch ko ruke hue centres se chunne do, phir centres ko 1 / count ke rate se khiskao.**

```text
Input     Output
1         2.666667 3
5 2 1 2   8.000000 2
1
3
9
7
4
0
10
```

Centre 0 ko 1 aur 3 milte hain aur wo 2 par khada hota hai; baad mein aawaaz 4 use gap ke ek tihai se khiskati hai, 2.666667 tak, jo 1, 3 aur 4 ka mean hai.

## Samasya samjho

- `start` sirf pehle chunaav ke kaam aata hai: pehli aawaaz ka rate 1 hai aur wo centre ko poora apne upar le aati hai.
- Counts saare batches mein chalte rehte hain.
- Aakhri batch chhota ho sakta hai aur wo bhi gina jaata hai.

> **Note:** Aakhri centre use mili aawaazon ka mean hai, par zaroori nahi ki ab uske sabse paas wali aawaazon ka. Shuru ki aawaazon ne tab chuna tha jab centres kachche the.

## Hal tak pahuncho

### Example 1: do aawaazon ka ek batch

Centres 0 aur 10, batch 4, 6.5. Ruke hue squared distances: 4 ke liye 16 aur 36, isliye centre 0; 6.5 ke liye 42.25 aur 12.25, isliye centre 1. Centres 4 aur 6.5 ban jaate hain.

**Kyun ye example?** Agar centre 0 pehle 4 par chala jaata, to aawaaz 6.5 use hi chunti, 12.25 ke saamne 6.25 se.

### Brute force

Har aawaaz ko uske centre ki list mein rakho aur har batch ke baad poori list ka average lo. Ye sahi hai, par saari aawaazein store karta hai, jo device nahi kar sakta.

### Optimal

Purana mean aur count kaafi hain: naya mean purane mean mein gap / naya count jodne se milta hai. Har batch ke liye ek distance table banao, owners chuno, aur uske baad hi ek ek aawaaz se centres khiskao.

## Code likho

Input padho, `running_centres` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k d) hai aur extra space O(batch k d) hai.

Aam galti: Chunna aur khiskana ek hi loop mein karna. Tab batch ki doosri aawaaz un centres ko dekhti hai jinhe pehli khiska chuki hai.

**Ruke hue centres se chuno, phir 1 / count se khiskao.**
