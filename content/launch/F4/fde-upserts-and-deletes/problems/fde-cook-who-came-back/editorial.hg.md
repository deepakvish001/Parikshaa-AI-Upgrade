## Samasya

**Har worker ko hamesha rakhna, aur phir bhi jaanna ki aaj kaun kaam par hai.**

```text
Input
1
{"calls": [["joined", "C-1", "Kamla Bai"], ["joined", "C-2", "Gopal Das"], ["left", "C-1", "2026-10-31"], ["working"], ["name_of", "C-2"]]}

Output
["new", "new", true, ["C-2"], "Gopal Das"]
```

Do cooks judte hain aur ek chhodti hai, isliye `working()` sirf doosre ko deta hai.

## Samasya samjho

- Ek code ka poori zindagi mein ek hi record hota hai.
- "Chhod diya" record mein likha ek din hai, record ka gayab hona nahi.
- `left` do baar kehna `left` ek baar kehne jaisa hi hai.

> **Note:** Database mein ye `left_on` jaisa column hai, jo kaam karne walon ke liye khaali hota hai. Khatra wo report hai jo is par filter lagana bhool jaye, isliye kai teams reports ko aisa view deti hain jo sirf kaam karne walon ko dikhata hai.

## Hal tak pahuncho

### Example 1: ek cook, poora saal

Farida judti hai, uska din khaali hai. 5 March ko chhodti hai, din likh jaata hai. Office 7 March ko message dohraata hai: din pehle se hai, isliye kuch nahi badalta. June mein wo phir judti hai: jawab `"back"` hai aur din khaali.

**Kyun ye example?** Ismein record ki zindagi ka har kadam hai, aur ek dohraaya hua message bhi.

### Brute force

Saare messages rakho aur har sawaal par shuru se padho. Baat sach rehti hai, par har saal ke messages ke saath har screen dheemi hoti jaati hai.

### Optimal

Code se naam aur din tak ka dict rakho. Judne par record banta hai ya din khaali hota hai, chhodne par din ek hi baar bharta hai, aur lists dekhti hain ki din khaali hai ya nahi.

## Code likho

Ek `WorkerBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) a call, and O(w log w) for `working` hai aur extra space O(w) hai.

Aam galti: Mark ke saath naam bhi mita dena, ya har dohraaye message par din phir se likhna. Pehli galti auditor ka jawab kho deti hai, doosri do din ka paisa zyada deti hai.

**Jaana likhne ki cheez hai, mitane ki nahi.**
