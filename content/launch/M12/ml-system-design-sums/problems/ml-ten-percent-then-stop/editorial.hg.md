## Samasya

**Steps mein badhte release ko dekho, aur batao ki wo kis look par roll back hua, poora hua ya abhi khula hai.**

```text
Input                                      Output
1                                          ROLLBACK 3 2 250 10 3.617790
2 4 3 0.05 0.1
10 50
1000 1000 100 1000
0.02 0.02 0.02 0.02
10 10 60 110 150 190 205 210 222 230 248
```

Step 1 look 2 par paas hota hai. 50 percent par pachaas requests mein paanch failures naye score ko upar ki line ke paar le jaate hain.

## Samasya samjho

- `sent` aur `failed` poore release par chalte hain; score ek hi step ka hota hai.
- `bad` ke numbers nayi service ki apni requests ginte hain, saari requests nahi.
- `base` har look par badalta hai, isliye wahi failure ginti raat ko theek aur dopahar ko kharab ho sakti hai.

> **Note:** Har look ke baad aam test dekhne se kai achhe release sirf kismat se ruk jaate hain. Ye do lines har baar dekhne ke liye hi bani hain.

## Hal tak pahuncho

### Example 1: sirf ek step

`lift` 2 aur `base` 0.1 lo. Failure log 2 = 0.693 jodta hai. Achhi request log(0.8 / 0.9) = -0.118 jodti hai. Das requests mein do failures se 1.386 - 0.942 = 0.444: thoda kharab jaisa.

**Kyun ye example?** Ek failure lagbhag chhah achhi requests jitna bhaari hai, ye aasani se mehsoos hota hai.

### Brute force

Har request chalao aur score badlo. Millions requests par ye bahut dheema hai.

### Optimal

Ek look ke andar sab achhi requests ka weight barabar hai, isliye look failures guna log `lift` plus achhi requests guna unka weight jodta hai. `bad` mein sorted search kisi bhi request number tak ke failures deta hai. Ek step ke liye running sums har look ke baad ka score ek saath dete hain; line paar karne wala pehla look step khatam karta hai, aur agla step agle look se apne share ke saath shuru hota hai.

## Code likho

Input padho, `watch_ramp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + s · n + n log f) hai aur extra space O(n + f) hai.

Aam galti: Score ko agle step mein le jaana. Tab chhote step ka achha ateet us kharabi ko chhupa dega jo sirf load par dikhti hai.

**Achhi requests bhi saboot hain; dono taraf jodo, look by look, step by step.**
