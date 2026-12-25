## Samasya

**Asha ki list ki pehli entry batao jiske baad koi tree dono lists se match nahi kar sakta.**

```text
Input         Output
6             5
5 3 2 1 6 4
1 2 3 4 5 6
```

Bilal ki list 1 se 6 hai, to 4 ko 5 ke left me hona hai. 6 likhne ke baad Asha 5 ke right me ja chuki hai aur 4 par kabhi wapas nahi aa sakti.

## Samasya samjho

- Asha head, left, right likhti hai.
- Bilal left, head, right likhta hai.
- Lists alag ho sakti hain, aur tumhe wo pehla pal chahiye jab ye pakka ho jaaye.

> **Note:** Takraav galat kuan aane se pehle bhi pakka ho sakta hai. Bas kisi kuen ka bahar band ho jaana kaafi hai.

## Hal tak pahuncho

### Example 1: ek seedha fit hone wala case

Asha 3 1 2 aur Bilal 2 1 3 lo. Head 3 Bilal ki list me aakhri hai, to 1 aur 2 uske left me hain. Kuan 1 agla left child banta hai. Kuan 2 Bilal ki list me 1 se pehle hai, to wo 1 ke left me lagta hai. Tree fit hai, jawab 0.

**Kyun ye example?** Numbers upar neeche hote hain to ajeeb lagta hai, par sirf Bilal ki list wali positions maayne rakhti hain.

### Brute force

Har k ke liye recursion se check karo ki pehli k entries rakhi ja sakti hain ya nahi. Har check me k tak steps lagte hain, kul lagbhag n squared, jo 100000 kuon ke liye bahut slow hai.

### Optimal

Naam ki jagah Bilal ki list wali position likho. Stack me wo kuen rehte hain jinhe abhi right branch mil sakti hai. Nayi position top se badi ho to pop karo; aakhri pop wale ka left poora ho gaya, isliye usse pehle ki har position use ho chuki honi chahiye. Sabse chhoti bachi position ko is deewar se milao.

## Code likho

Input padho, `firstClash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-name-that-breaks-two-lis-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf ye dekhna ki nayi position deewar ke baad hai. Tab chhoota hua kuan der se pakda jaata hai.

**Tree me right jaate hi left ka sab kuch hamesha ke liye band ho jaata hai.**
