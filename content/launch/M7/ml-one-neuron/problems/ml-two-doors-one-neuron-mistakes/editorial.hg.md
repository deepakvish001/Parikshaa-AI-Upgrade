## Samasya

**Chaar gine hue patterns par ek step neuron ke sabse kam galat din aur uske chaar jawab nikalo.**

```text
Input     Output
2         4 0 1 1 1
1 6 5 9   5 0 1 1 1
7 2 1 0
0 5 6 2
9 1 0 4
```

Case 2 mein azaad chunav 0 1 1 0 hai, 3 galat din, par ek line use nahi bana sakti. Sabse sasta badlaav aakhri jawab hai, 2 din zyada, isliye 5.

## Samasya samjho

- Jawab 1 `no` dinon par galat hai, jawab 0 `yes` dinon par.
- Weights negative ho sakte hain, isliye khula darwaza guard ke khilaaf bhi bol sakta hai.
- Barabar results mein chhota chaar-digit number jeetta hai.

> **Note:** "Theek ek on ho" wale rule ko XOR kehte hain. Networks ko doosri layer kyun chahiye, iski mashhoor wajah yahi hai.

## Hal tak pahuncho

### Example 1: dedh hafte ke notes

`yes` 4 0 1 3 hai aur `no` 0 2 2 1. Azaadi se hum 1 0 0 1 kehte, 0 + 0 + 1 + 1 = 2 galat din. Usme aamne-saamne ke kone chahiye. Teesra jawab badalna 1 din zyada leta hai, isliye result 1 0 1 1 hai, 3 galat din.

**Kyun ye example?** Isse dikhta hai ki har pattern ka akela sabse achha jawab pahunch se bahar ho sakta hai.

### Brute force

Bahut se chhote weights aur bias try karo, har neuron ko chaar patterns par chalao aur galat din gino. Kaam karta hai, par bharosa chahiye ki weights ki list kaafi lambi hai.

### Optimal

Chaar patterns square ke kone hain aur neuron ek seedha cut. Jab 1 do aamne-saamne ke konon par ho, to ek jodi ke scores ka jod doosri jodi ke jod ke barabar hota hai, phir bhi ek ko 0 ya zyada aur doosre ko 0 se kam hona padega. Baaki 14 sab bante hain. Har ek ke galat din gino aur pehla sabse chhota rakho.

## Code likho

Input padho, `fewest_wrong` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Har pattern ki majority le lena aur ye na poochna ki ek line chaaron jawab de bhi sakti hai ya nahi.

**Ek neuron ek seedha cut hai, aur seedha cut aamne-saamne ke konon ko jod nahi sakta.**
