## Samasya

**Tokens `1, 2, ..., 2n` ko 2 tokens wali `n` teams me baanto, aise ki har team ke 2 numbers ka gcd 1 ho. Tokens `x` aur `y` ek hi team me hone chahiye. Aisa koi bhi bantwara print karo, ya `-1` agar koi nahi hai.**

```
Input:
4
3 2 5
2 1 3
4 5 2
3 3 6

Output:
2 5
1 6
3 4
-1
5 2
1 6
3 4
7 8
-1
```

Raat 1 me tokens 1 se 6 hain, aur dosto ke paas 2 aur 5 hain. Bantwara `2 5`, `1 6`, `3 4` chalta hai: gcd(2, 5) = 1, gcd(1, 6) = 1, gcd(3, 4) = 1. Raat 2 me tokens 1 se 4 hain aur dost 1 aur 3; baaki tokens 2 aur 4 hain, jinhe team banani padegi, aur gcd(2, 4) = 2. To `-1`. Raat 4: dosto ki apni team, 3 aur 6, ka gcd 3 hai, to turant `-1`.

Ye ek **construction** problem hai: hum koi bhi valid bantwara print karte hain, aur checker use jaanchta hai. Isme ek twist bhi hai. Dosto ke bina ye ek line ki chaal hoti. 1 fixed team ke saath, humein theek pata karna hai ki bantwara kab maujood hai, aur use saabit karna hai.

## Samasya samjho

Chalo problem ko neeche se dobara banaate hain.

**Coprime** ka matlab: 1 se bada koi number dono ko divide nahi karta. `gcd(4, 9) = 1`, to 4 aur 9 coprime hain. `gcd(4, 6) = 2`, to 4 aur 6 nahi.

1 raat ke liye output kaisa hona chahiye?

- **Theek `n` teams,** har ek me 2 tokens.
- **1 se `2n` tak ka har token theek ek baar aata hai.** Koi token chhoota nahi, aur koi token 2 teams me nahi.
- **Har team coprime hai.**
- **Teams me se 1 `x` aur `y` hai.** Kisi bhi order me: `5 2` wahi team hai jo `2 5`.
- **Ya `-1`,** jab aisa koi bantwara maujood na ho.

Solution ka dhaancha, use jaanne se pehle:

```
read n, x, y -> can the rest be paired? -> no: print -1 -> yes: print the friends' team and the other teams
```

> **Note:** Teams ka order aur team ke andar ka order maayne nahi rakhta. Checker ek baar me 2 tokens ko 1 team ki tarah padhta hai. To apni teams ko sample jaisa dikhane ke liye sort karne me mehnat mat karo. Mehnat ye saabit karne me lagao ki har team coprime hai.

### Input ke baare me sawaal

- Kitni raatein? **10^4 tak.**
- `n` kitna bada? **1 se `5 · 10^4` tak,** aur saari raaton ke `n` milakar zyada se zyada `5 · 10^4`. To kul milakar zyada se zyada 10^5 tokens print karne hain.
- Kya `x` aur `y` alag hain? **Haan,** aur dono 1 aur `2n` ke beech hain.
- Kya `x < y` hai? **Zaroori nahi.** Upar raat 3 me `x = 5, y = 2` hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Aksar nahi.** Raat 3 me `5 2`, `1 6`, `3 4`, `7 8` ke alawa bantwara `5 2`, `1 4`, `3 8`, `6 7` bhi chalta hai. Checker koi bhi valid bantwara accept karta hai.
- `-1` kab sahi hai? **Is problem ka asli sawaal yahi hai.** Hum ek sateek rule dhoondhenge.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

**Step 0: dosto ke bina problem.** `1 2`, `3 4`, ..., `(2n - 1) 2n` jodo. Har team coprime kyun hai? Padosi `k` aur `k + 1` lo. Agar koi `d` dono ko divide karta hai, to `d` unke antar ko bhi divide karta hai, `(k + 1) - k = 1`. 1 ko divide karne wala akela positive number 1 hai. To **`gcd(k, k + 1) = 1` hamesha.** Poora solution isi ek baat par tika hai.

**Example 1:** `n = 3, x = 2, y = 5` → `2 5`, `1 6`, `3 4`.

**Kyun ye example?** Dost saaf pattern `1 2, 3 4, 5 6` tod dete hain: token 2 team `1 2` se le liya gaya, aur token 5 team `5 6` se. Bache hue 1 aur 6 padosi nahi hain. Example ilaaj dikhata hai: token 1 **har** number ka coprime hai, kyunki 1 ka akela divisor 1 hai.

**Example 2:** `n = 2, x = 1, y = 3` → `-1`.

**Kyun ye example?** gcd(1, 3) = 1, to dosto ki team khud theek hai. Phir bhi jawab `-1` hai. Dosto ke gcd ke alawa kuch aur ise rokta hai, aur humein wo dhoondhna hai.

**Example 3:** `n = 3, x = 3, y = 6` → `-1`.

**Kyun ye example?** Yahan dosto ki team seedha rule todti hai: 3 dono ko divide karta hai. Baaki ko kaise bhi jodo, ye team fail hoti hai.

Example 2 ko dhyaan se dekhte hain, index 0 se shuru karke. Tokens 1, 2, 3, 4 hain. Dost 1 aur 3 le lete hain. Bache: 2 aur 4. Inhe team banani hi padegi, aur gcd(2, 4) = 2. Dono **even** hain.

Yahi chaabi hai: **2 even tokens kabhi coprime nahi hote**, kyunki 2 dono ko divide karta hai. To valid bantwaare me har even token ek odd token ke saath baithta hai. Chalo gino. Tokens 1 se `2n` me theek `n` evens aur `n` odds hain. Har team "odd + even" honi chahiye, to dosto ki team bhi "odd + even" honi chahiye.

- Agar `x` aur `y` **dono odd** hain, to baaki tokens me `n` evens hain par sirf `n - 2` odds. Kam se kam 2 evens ko odd partner nahi milta. Namumkin.
- Agar `x` aur `y` **dono even** hain, to 2 dono ko divide karta hai: unki apni team fail.

To bantwara tabhi ho sakta hai jab **`x` aur `y` ki parity alag ho aur `gcd(x, y) = 1`.** Yahi invariant hai.

### Brute force

Seedha tareeka: backtracking. Dosto ki team rakho. Bina team ka sabse chhota token lo, aur har free partner aazmao jo uska coprime ho. Recurse karo. Agar sab jud gaye, print karo. Agar koi partner kaam na kare, peeche jao.

```
search(free tokens):
    if none left: success
    a = smallest free token
    for every other free token b with gcd(a, b) = 1:
        team (a, b), search(the rest); if success: stop
    fail
```

Ye sahi hai: ye har mumkin bantwara aazmaata hai. Yahi hamara `brute.py` hai, aur ye chhote tests check karta hai.

Ye kitna slow hai? `2m` tokens ko pairs me baantne ke tareeke `(2m - 1) · (2m - 3) · ... · 3 · 1` hain. `2m = 10` ke liye ye 945 hai. `2m = 20` ke liye lagbhag 6.5 · 10^8. `2m = 10^5` ke liye bezubaan bada. Jab jawab `-1` ho, search ko haar maanne se pehle sab aazmane padte hain. Sirf bahut chhote `n` mumkin hain.

### Optimal

Zaroori shart hum jaante hain. Ab construction saabit karti hai ki wo kaafi bhi hai.

Maan lo `gcd(x, y) = 1` aur `x`, `y` ki parity alag hai. `a = min(x, y)` aur `b = max(x, y)` lo. `a` aur `b` hataane se line `1, 2, ..., 2n` lagaatar free tokens ke zyada se zyada 3 **blocks** me kat jaati hai:

```
[1 .. a-1]   a   [a+1 .. b-1]   b   [b+1 .. 2n]
```

Beech wale block me `b - a - 1` tokens hain. Kyunki `a` aur `b` ki parity alag hai, `b - a` odd hai, to `b - a - 1` **even** hai.

**Case 1: `a` odd hai** (to `b` even hai). Pehle block me `a - 1` tokens hain, even sankhya. Aakhri block me `2n - b` tokens hain, wo bhi even. Har block ki length even hai, to har block ke andar padosi jod sakte hain: `1 2`, `3 4`, aur aage. Har team `k, k + 1` hai, jo coprime hai.

**Case 2: `a` even hai** (to `b` odd hai). Ab pehle block me `a - 1` tokens hain, **odd**, aur aakhri me `2n - b` tokens, wo bhi **odd**. Padosi jodne se har ek me 1 token bach jaata. To hum pehle 2 bache hue tokens ko jodte hain: **token 1** (pehle block ka pehla token) ko **token `b + 1`** (aakhri block ka pehla token) ke saath team karo. gcd(1, kuch bhi) = 1, to ye team theek hai. Dono tokens maujood hain: `a ≥ 2`, to token 1 free hai; `b` odd hai aur zyada se zyada `2n - 1`, to `b + 1 ≤ 2n` free hai. Inhe hataane ke baad blocks hain `[2 .. a-1]` jisme `a - 2` tokens, even; beech wala block, even; aur `[b+2 .. 2n]` jisme `2n - b - 1` tokens, even. Har ek me padosi jodo.

**Dono cases ko code karne ka ek saaf tareeka.** `x`, `y` (aur case 2 me `1` aur `b + 1`) ko used mark karo. Phir `v = 1, 2, ..., 2n` chalo, used tokens chhodo, aur free wale ko badhte order me ek baar me 2 jodo. Kyunki har block ki length even hai, har banaya hua pair 1 block ke andar hai, aur uske 2 tokens padosi hain: pair `v - 1, v` hai. To har team coprime hai.

To rule sateek hai: **bantwara tab aur sirf tab maujood hai jab `gcd(x, y) = 1` ho aur `x + y` odd ho.** Humne is rule ko `n ≤ 6` wale har `(n, x, y)` par brute force se milaya, aur ye sab par sahi nikla.

Example 1 phir chalaate hain: `n = 3`, dost 2 aur 5. gcd(2, 5) = 1 aur `2 + 5 = 7` odd hai: mumkin. `a = 2` even hai, to case 2: team `1 6`. Used: 1, 2, 5, 6. Chalo: 3 free, 4 free → team `3 4`. Ho gaya: `2 5`, `1 6`, `3 4`.

Aur sample ki raat 3, dost 5 aur 2: wahi `a = 2, b = 5`, to phir `1 6`, aur phir 3 4 aur 7 8.

Ab lalchaane wale galat mod.

Pehla galat mod dosto ko rakhkar baaki tokens ko sorted order me jodna hai, case 2 ke ilaaj ke **bina**. Ye "pehle ki tarah padosi jodo" jaisa lagta hai. **Par isse galat jawab aata hai!** `n = 3`, dost 2 aur 5 ke liye bache tokens order me 1, 3, 4, 6 hain, aur pairs `1 3` aur `4 6` bante hain. gcd(4, 6) = 2. Tokens 4 aur 6 **list me** padosi hain, **value me** nahi. Seekh: `gcd(k, k + 1) = 1` wali baat ko asli padosi chahiye. Sirf list nahi, blocks ki length check karo.

Doosra galat mod sirf dosto ki parity check karna hai. Dost 3 aur 6 ki parity alag hai, to ye program aage badhta hai aur aisa bantwara print karta hai jisme team `3 6` hai, gcd 3 ke saath. Seekh: fixed team bhi ek team hai. Har rule us par bhi lagta hai.

Teesra galat mod ulta hai: sirf `gcd(x, y) = 1` check karna. Dost 1 aur 3 ye test paas kar lete hain. Par dono odd hain, aur ginti wala tark dikhata hai ki tab 2 evens ko team share karni padegi. Jo bhi program "bas baaki ko jod do" kare, wo `2 4` jaisi team print karta hai. Seekh: `-1` ki condition ke aksar 2 alag hisse hote hain. Har ek ko uske apne chhote example se dhoondho.

Chautha galat mod dosto ko nazarandaaz karke `1 2, 3 4, ...` print karna hai. Ye twist ke bina wali problem ka sahi jawab hai, isliye convincing lagta hai, aur tab paas bhi ho jaata hai jab dosto ke paas sanyog se `2j - 1` aur `2j` hon. Baaki har jagah dost alag ho jaate hain. Seekh: twist do baar padho. Aksar wahi poori problem hota hai.

> **Note:** Jab construction me koi fixed tukda zabardasti daala jaaye, dekho wo apne aas-paas ke saath kya karta hai. Yahan 2 tokens hataane se blocks bachte hain, aur **har block ki length ki parity** tay karti hai ki padosi jodna ab bhi chalega ya nahi. Lengths ginna hi poora proof hai.

**C++: rule, ilaaj, phir order me padosi.**

```cpp
if (gcdOf(x, y) != 1 || (x + y) % 2 == 0) { out += "-1\n"; continue; }
int a = min(x, y), b = max(x, y);
vector<char> used(2 * n + 2, 0);
used[x] = used[y] = 1;
out += to_string(x) + " " + to_string(y) + "\n";
if (a % 2 == 0) {
    used[1] = used[b + 1] = 1;
    out += "1 " + to_string(b + 1) + "\n";
}
int prev = 0;
for (int v = 1; v <= 2 * n; v++) {
    if (used[v]) continue;
    if (prev == 0) prev = v;
    else { out += to_string(prev) + " " + to_string(v) + "\n"; prev = 0; }
}
```

Hum apne function ka naam `gcdOf` rakhte hain, `gcd` nahi, taaki `using namespace std` ke saath standard library ke `gcd` se takraaye nahi.

**Java: wahi.**

```java
if (gcdOf(x, y) != 1 || (x + y) % 2 == 0) { out.append("-1\n"); continue; }
int a = Math.min(x, y), b = Math.max(x, y);
boolean[] used = new boolean[2 * n + 2];
used[x] = used[y] = true;
out.append(x).append(' ').append(y).append('\n');
if (a % 2 == 0) {
    used[1] = used[b + 1] = true;
    out.append("1 ").append(b + 1).append('\n');
}
int prev = 0;
for (int v = 1; v <= 2 * n; v++) {
    if (used[v]) continue;
    if (prev == 0) prev = v;
    else { out.append(prev).append(' ').append(v).append('\n'); prev = 0; }
}
```

`prev` us team ka pehla token rakhta hai jo abhi partner ka intezaar kar rahi hai; 0 ka matlab "koi intezaar nahi kar raha", jo surakshit hai kyunki tokens 1 se shuru hote hain.

## Code likho

Pehle sanity checks:

- Kya `-1` tab print hota hai jab gcd(x, y) > 1 ho, aur jab `x` aur `y` dono odd hon? (Dono even gcd me aa jaata hai.)
- Kya dosto ki team theek ek baar print hoti hai?
- Case 2 me, kya team `1, b + 1` judti hai, jahan `b` **bada** dost token hai?
- Kya `x > y` bhi utna hi chalta hai jitna `x < y`?
- Kya `n = 1` chalta hai? Akeli dosto ki team 1 aur 2 hai.
- Kya `used` array index `2n` ke liye kaafi bada hai, aur har raat ke liye naya hai?

[[code-tabs]]

Saare 5 programs ek hi plan maante hain. C version har raat ke liye apna `used` array 0 se `2n + 1` tak saaf karta hai, jo kul kaam ko `n` ke jod tak seemit rakhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 ki saari 4 raaton par chalaate hain.

[[visual:quiz-teams-dry-run]]

Raat 1 ko ilaaj `1 6` aur phir padosi `3 4` chahiye. Raat 2 parity se fail hoti hai. Raat 3 ko `1 6`, phir `3 4` aur `7 8` chahiye. Raat 4 fail hoti hai kyunki 3 dono dosto ko divide karta hai.

**Time complexity:** har raat ke liye O(n + log(x)): 1 gcd aur `2n` tokens par 1 chaal. Kul milakar O(total `n`), lagbhag 10^5 kadam.

**Space complexity:** `used` array ke liye O(n).

**Checker kaise likhoge?**

1. Har raat ke liye khud tay karo ki bantwara maujood hai ya nahi: `gcd(x, y) = 1` aur `x + y` odd. Contestant ke `-1` par kabhi bharosa mat karo.
2. Agar koi nahi hai, to agla token `-1` hona chahiye.
3. Warna theek `2n` tokens ko 2 tokens wali `n` teams ki tarah padho. Har token 1 se `2n` tak ka poora number ho, aur koi token do baar na aaye. `2n` tokens aur koi repeat nahi, to har token theek ek baar aata hai.
4. Har team ka gcd 1 ho, aur 1 team `{x, y}` ho.
5. Aakhir me extra output reject karo.

Yahi hamara `checker.py` hai. Brute force raat 3 ke liye sach me alag bantwara print karta hai, `5 2`, `1 4`, `3 8`, `6 7`, kyunki wo pehle sabse chhota partner aazmaata hai; checker dono accept karta hai.

Dilchasp observations:

- **Padosi hamesha coprime hote hain:** common divisor antar 1 ko divide karta hai.
- **2 evens kabhi coprime nahi:** to evens aur odds ko jodi banani padti hai, aur unhe ginne se `-1` ka rule milta hai.
- **Token 1 sabka partner hai,** har cheez ka coprime. Wo 1 bure case ko theek karta hai.
- **Block lengths padosi jodna tay karti hain.** Even blocks apne andar jud jaate hain; 2 odd blocks ko 1 pul wali team chahiye.

Humne kaise test kiya:

- Dost jo dono odd aur coprime hain, jaise 1 aur 3, ya 3 aur 5, sirf-gcd wala check pakadte hain.
- Alag parity aur common factor wale dost, jaise 3 aur 6 ya 5 aur 10, sirf-parity wala check pakadte hain.
- Dost jinka chhota token even hai, jaise 2 aur 5, bina ilaaj ki sorted jodi pakadte hain.
- Siron par dost, jaise 2 aur `2n - 1` (to `b + 1 = 2n`), ya 1 aur `2n`, seemaayein check karte hain.
- `n = 1`, kai chhoti raatein, aur `n = 5 · 10^4` har raat ka reset aur sabse lamba output check karte hain.

Aam galtiyan:

- Baaki ko sorted order me jodna bina check kiye ki pairs asli padosi hain.
- Bhool jaana ki dosto ki team coprime honi chahiye.
- Parity wali ginti bhool jaana.
- Dosto ko nazarandaaz karna.
- Maan lena ki `x < y`.
- C++ me `using namespace std` ke saath apne function ka naam `gcd` rakhna.

Is chapter ki related problems: `palindrome-from-letter-counts` (pairs aur ek parity invariant), `zero-sum-distinct-values` (cancel hone wale pairs aur 1 fix-up group), aur `array-with-mex-k` (baaki ko aisi value se bharo jo rule tod na sake).

Interview follow-ups:

- **Agar tokens `l, l + 1, ..., r` hon jahan `r - l + 1` even hai, aur koi dost nahi?** Padosi `l, l + 1` jodo, aur aage. Ye hamesha chalta hai, `10^18` tak ke `l` aur `r` ke liye bhi, kyunki har `k` ke liye `gcd(k, k + 1) = 1`.
- **Agar 2 teams fixed hon?** Tab parity ginti ke liye dono fixed teams ko "odd + even" hona chahiye, aur free blocks 5 tak ho sakte hain. Kai odd blocks ke saath kai pul wali teams chahiye, aur token 1 sirf ek baar use ho sakta hai; rule mushkil ho jaata hai. Brute force se chhote cases aazmao.
- **Agar har team ka gcd theek 2 hona chahiye?** Tab har token even hona chahiye, jo 1 maujood hote hi fail ho jaata hai.
- **Agar team ko `gcd > 1` chahiye?** Tab token 1 kabhi rakha nahi ja sakta, to token 1 maujood ho to jawab hamesha `-1` hai.
- **Kitne bantwaare hain?** Coprime perfect matchings ginna aam taur par mushkil problem hai; construction ko bas 1 chahiye.

**Revision card:** `gcd(k, k + 1) = 1`; 2 evens kabhi coprime nahi; `-1` agar gcd(x, y) > 1 ya dono odd; agar `min(x, y)` even hai, `1` ko `max(x, y) + 1` ke saath team karo; baaki ko badhte order me jodo.

**Jab koi fixed tukda saaf pattern tod de, gino ki wo peeche kya chhodta hai: tukdon ki parity batati hai ki jawab kab `-1` hai aur akela ilaaj kahan jaana chahiye.**
