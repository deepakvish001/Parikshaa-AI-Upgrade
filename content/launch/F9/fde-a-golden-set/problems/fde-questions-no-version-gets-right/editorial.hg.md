## Samasya

**Har test run ko ek core score aur ek hard score do, jabki sawaal apne pichhle results se group badalte hain.**

```text
Input
1
{"out_after": 2, "back_after": 1, "runs": [{"G1": true, "G2": false, "G3": true}, {"G1": false, "G2": true}, {"G1": true, "G2": true, "G3": false}]}

Output
{"hard": [], "runs": [{"core": [2, 3], "hard": [0, 0]}, {"core": [1, 2], "hard": [0, 0]}, {"core": [2, 3], "hard": [0, 0]}]}
```

G1, G2 aur G3 ek ek baar fail hote hain, aur `out_after` 2 hai. Koi nahi hatta, hard ki ginti [0, 0] rehti hai, aur core mein 3 mein se 2, 2 mein se 1 aur 3 mein se 2 dikhta hai.

## Samasya samjho

- Silsila ek sawaal ka aur uske apne runs ka hota hai, calendar ka nahi.
- Hard group mein `passed` achhi khabar hai: version ne kuch naya seekha.
- `asked` dono groups mein har run mein badal sakta hai, isliye sirf percent kabhi mat dikhao.

> **Note:** Customer ko dono numbers saath batao: "core 45 mein se 44, hard 5 mein se 1". Akela number galat sawaal bulata hai.

## Hal tak pahuncho

### Example 1: photo wala sawaal, `out_after` 3 aur `back_after` 2

Wo fail, fail, pass, fail, fail, fail hota hai. Pass silsile ko 0 kar deta hai, isliye wo chhathe run ke baad hi core se nikalta hai. Phir do baar pass hota hai aur nauvein run se phir core mein hai.

**Kyun ye example?** Ismein dono tarah ke silsile dikhte hain aur ek toota hua silsila bhi.

### Brute force

Har run aur har sawaal ke liye usse pehle ka sab kuch phir chalao taaki group mile. 60 runs aur 200 sawaalon par ye wahi kaam lagbhag tees baar dohrata hai.

### Optimal

Har sawaal ka group aur abhi ke silsile ki lambai yaad rakho. Har run mein use uske group ki ginti mein jodo, phir silsila badhao ya 0 karo, aur silsila poora ho to sawaal hatao. Jo sawaal poocha nahi gaya use mat chhuo.

## Code likho

Input padho, `score_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total results) per case hai aur extra space O(q) hai.

Aam galti: Pehle hatana aur baad mein ginna. Tab core score theek usi waqt badhta hai jab zyada sawaal fail hote hain.

**Jo result gin rahe ho use dekhne se pehle tay karo ki sawaal kis group ka hai.**
