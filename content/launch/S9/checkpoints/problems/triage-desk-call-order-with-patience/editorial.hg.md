## Samasya

**Wo sabse accha order batao jisme koi k se zyada baar overtake na ho.**

```text
Input       Output
5 2         3 4 1 2 5
2 3 9 8 7
```

Pehle do urgent picks patient 3 aur 4 hain. Dono calls patient 1 aur 2 ko overtake karti hain, jisse 2 ki limit poori ho jaati hai, to agle wahi hain. Patient 5 aakhir me.

## Samasya samjho

- `u[i]` urgency hai; number `i` aane ke kram me jagah bhi hai.
- `k = 0` ho to aane ka kram hi majboori hai.
- Pehle aaye patient ko bulane se uske baad aaya koi overtake nahi hota.

> **Note:** Limit is par hai ki patient ko baad wale kitni baar paar karte hain, is par nahi ki koi kitna aage koodta hai.

## Hal tak pahuncho

### Example 1: ek patient jo baar baar peeche chhootta hai

k = 1 aur urgencies 1, 2, 3 lo. Sabse urgent patient 3 pehle bulaya jaata hai. Ab patient 1 ka ek overtake ho gaya, jo limit hai, to patient 1 bulao. Phir patient 2 ka bhi ek overtake hai, aur wahi bacha hai.

**Kyun ye example?** Pehle k + 1 aaye logon me se best lene par 2 aur phir 3 bulaye jaate, aur patient 1 do baar overtake hota.

### Brute force

Saare orders try karna kuch patients ke liye sahi hai, usse aage namumkin.

### Optimal

Calls ek ek karke chuno. Sabse pehle aaye waiting patient j se pehle wale sab bulaye ja chuke hain. Isliye `t` calls ke baad unme se `t - j` (jagah 0 se gino) baad me aaye log the jinhone j ko overtake kiya, aur koi aur waiting patient isse zyada overtake nahi hua. Agar `t - j` barabar `k` hai to sirf j bulaya ja sakta hai. Warna koi bhi waiting patient safe hai, to heap se sabse urgent lo, barabari me pehle aaya.

## Code likho

Input padho, `callOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:triage-desk-call-order-with-pa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye limit lagana ki chuna gaya patient kitna aage se aa sakta hai, jabki ginna ye hai ki waiting wale kitni baar paar hue.

**Jab koi limit toot sakti ho, to wo ek element dhoondo jo use todne ke sabse paas hai.**
