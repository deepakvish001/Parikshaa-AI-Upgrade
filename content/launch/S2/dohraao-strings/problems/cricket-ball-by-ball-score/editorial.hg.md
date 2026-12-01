## Samasya

**Ek line innings ki har ball ko tokens ki tarah deti hai: runs `0`..`6`, wicket `W`, wide `wd`, no-ball `nb`, ya runs wali no-ball jaise `nb4`. Score `runs/wickets` aur overs `O.B` print karo, jahan overs me sirf legal balls ginti hain, aur 10th wicket ke baad kuch nahi ginta.**

```text
Input                       Output
1 4 wd 0 W nb4 6 2 nb 3     23/1 1.1
```

Runs hain `1 + 4 + 1 + 0 + 0 + 5 + 6 + 2 + 1 + 3 = 23`. Ek wicket gira. Legal balls hain `1`, `4`, `0`, `W`, `6`, `2` aur `3`: saat, yaani ek over aur ek ball, `1.1`. `wd`, `nb4` aur `nb` runs dete hain par legal balls nahi hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Chhote codes ki line, jisme har code ka apna niyam ho, "words me todo, phir har word par faisla" wali samasya hai, aur mushkil hissa niyam hain, todna nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Input tokens ki **ek line** hai, single spaces ke saath, `10^5` tokens tak.
- Har token **paanch tarah** me se ek hai: run ka digit, `W`, `wd`, `nb`, ya `nb` aur ek digit.
- Har tarah zyada se zyada **teen counters** badalti hai: runs, wickets aur legal balls.
- Overs **chautha counter nahi** hain. Ye ant me legal balls se aate hain: `legal / 6` aur `legal % 6`.
- **10th wicket** ke baad har token chhod diya jaata hai. 10th wicket khud phir bhi ginta hai.

Niyamon ko ek table me rakhte hain, kyunki poora hal yahi table hai:

| Token | Runs | Wicket | Legal ball |
|---|---|---|---|
| `0`..`6` | wahi digit | nahi | haan |
| `W` | 0 | haan | haan |
| `wd` | 1 | nahi | nahi |
| `nb` | 1 | nahi | nahi |
| `nbK` | 1 + K | nahi | nahi |

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read the whole line and split it into tokens
    // runs = 0, wickets = 0, legal = 0
    // for each token:
    //     if wickets == 10, stop: the side is all out
    //     W: wickets++, legal++
    //     wd: runs += 1
    //     nb or nbK: runs += 1, plus K if there is a digit
    //     a digit: runs += digit, legal++
    // print runs/wickets legal/6.legal%6
    return 0;
}
```

### Input ke baare me sawaal

- Tokens kaise alag hain? **Single spaces** se, aur line ke kinaaron par koi space nahi.
- Kya wide 1 se zyada run de sakti hai, jaise `wd4`? **Nahi**. Wide hamesha `wd` hai, 1 run.
- Kya `nb0` ho sakta hai? **Nahi**. Bina bat ke runs wali no-ball bas `nb` hai.
- Kya line me 10 se zyada wickets ho sakte hain? **Haan**. Scorer likhta reh sakta hai; hum 10th ke baad rukte hain.
- Kya line me ek bhi wicket na ho, aisa ho sakta hai? **Haan**. Tab hum har token padhte hain.

### Numbers ke baare me sawaal

- Zyada se zyada kitne runs? Har token zyada se zyada 7 runs deta hai (`nb6`), to `7 · 10^5` tak. Ye `int` me aa jaata hai; `long long` / `long` ki koi keemat nahi.
- Zyada se zyada kitni legal balls? `10^5`, yaani `16666` overs tak.

### Output ke baare me sawaal

- Ek line: `runs/wickets O.B`, jaise `23/1 1.1`.
- Kya overs `0.0` ho sakte hain? **Haan**, jab line me sirf wides aur no-balls hon: `wd nb` se `2/0 0.0` milta hai.
- Theek 6 legal balls ke baad `1.0` print karein ya `0.6`? **`1.0`**. `B` 0 se 5 ke beech hai.

### Module ka kaunsa auzaar?

Is chapter ki method table me teen badi rows hain: **ginti**, **two pointers** aur **build**. Code likhne se pehle poochhte hain ki ye samasya kaunsi hai.

- **Two pointers** string ke do kinaaron ki tulna karte hain. Yahan kuch bhi dono kinaaron se nahi padha jaata; innings aage badhti hai, ball ke baad ball.
- **26-box ginti** batati hai "har letter kitne". Hum ginte zaroor hain, par letters nahi: hum runs, wickets aur legal balls ginte hain, aur har token unhe alag niyam se badalta hai. Teen saade counters kaafi hain.
- String **build** karna lambe jawabon ke liye hai. Hamara jawab ek chhoti line hai.

To asli auzaar "words, sentence, line" wali row hai: **line ko tokens me todo**, phir har token par ek faisla. Har faisle ke andar hum characters chapter ke do chhote auzaar lagate hain: token ka ek character dekhna, aur digit ko number banane ke liye `c − '0'`. Yahi mel revision lesson ne maanga tha: pehle rows ke naam lo, phir unhe jodo.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 4 wd 0 W nb4 6 2 nb 3   ->  23/1 1.1
```

**Kyun ye example?** Har tarah ka token kam se kam ek baar aata hai. Ye table ki har row jaanchta hai, aur extras ki wajah se legal balls ki ginti (7) tokens ki ginti (10) se alag hai.

```text
0 0 0 0 0 wd 0   ->  1/0 1.0
```

**Kyun ye example?** Chhe legal balls theek ek over banati hain, to overs `1.0` hain, `0.6` nahi. Beech ki wide ek run deti hai par over ko aage nahi badhati. Jo program har token ginta hai wo `1.1` print karta hai.

```text
W W 1 W W W wd W W W W W 4 6   ->  2/10 1.5
```

**Kyun ye example?** 10th wicket 12th token par girta hai. Uske baad ke `4` aur `6` chhodne hain. Jo program chalta rehta hai wo `12/10 2.1` print karta hai.

Kuch observations:

- Tokens spaces se alag hain, to line todne se har ball ka theek ek token milta hai. `stringstream` / `StringTokenizer` / `split()` sab chalte hain.
- Har token ki tarah **uske pehle character** se pata chalti hai: digit, `W`, `w` (sirf `wd` `w` se shuru hota hai) ya `n` (sirf no-balls `n` se shuru hoti hain). Runs wali no-ball ki length 3 hai, aur uska teesra character digit hai.
- Digit character `c − '0'` se number banta hai.
- Overs ko apni alag ginti nahi chahiye. Legal balls pata hon, to `legal / 6` poore overs hain aur `legal % 6` baaki.
- All-out niyam loop ki **rukne wali shart** hai. Ise token use karne se **pehle** jaanchna hai, taaki 10th wicket ke baad wala token pehla chhoota hua ho.

### Brute force

Ek seedha, surakshit tareeka: har pass me ek kaam.

1. Tokens par chalo aur list ko 10th `W` ke theek baad kaat do.
2. Bache tokens par chalo aur runs jodo.
3. Dobara chalo aur `W` gino.
4. Phir chalo aur legal balls gino.
5. Legal balls ko ek-ek ball gin kar overs banao: `balls += 1`, aur jab `balls` 6 ho jaaye, `overs += 1` aur `balls = 0`.

```python
for _ in range(legal):
    balls += 1
    if balls == 6:
        overs += 1
        balls = 0
```

Ye sahi hai, aur har pass ko akele jaanchna aasan hai. Ye line ko chaar-paanch baar chalta hai aur bache tokens ki copy rakhta hai. `10^5` tokens ke saath ye phir bhi tez hai, to yahan brute force bahut dheema nahi; bas zaroorat se lamba hai, aur bug chhupne ki zyada jagah hai.

### Optimal

Saare counters **ek walk** me badle ja sakte hain, kyunki har token unhe alag-alag badalta hai. Aur haath se overs ginna `/` aur `%` jaisa hi hai.

1. `runs = wickets = legal = 0`.
2. Har token `tok` ke liye:
   - agar `wickets == 10`, to ruko;
   - agar `tok` `W` hai: `wickets += 1`, `legal += 1`;
   - warna agar `tok` `wd` hai: `runs += 1`;
   - warna agar `tok` `n` se shuru hota hai: `runs += 1`, aur agar uski length 3 hai, to `runs += tok[2] − '0'`;
   - warna (ek digit): `runs += tok[0] − '0'`, `legal += 1`.
3. `runs`, `/`, `wickets`, ek space, `legal / 6`, `.`, `legal % 6` print karo.

`if` ka kram yunhi nahi hai. `W` aur `wd` poori string barabari se jaanche jaate hain. No-ball wali jaanch sirf pehla letter dekhti hai, jo surakshit hai kyunki koi aur token `n` se shuru nahi hota. Aakhri branch "baaki sab" hai, jo niyamon ke hisaab se sirf digit ho sakta hai.

Chalo pehle sample par haath se chalate hain, token 0 se shuru karke:

- `1`: runs 1, legal 1. Overs `0.1`.
- `4`: runs 5, legal 2. Overs `0.2`.
- `wd`: runs 6. Legal 2 hi rehta hai.
- `0`: runs 6, legal 3.
- `W`: wickets 1, legal 4.
- `nb4`: runs `6 + 1 + 4 = 11`. Legal 4 hi rehta hai.
- `6`: runs 17, legal 5.
- `2`: runs 19, legal 6. Overs `1.0`: pehla over poora.
- `nb`: runs 20. Legal 6 hi rehta hai.
- `3`: runs 23, legal 7. Overs `1.1`.

Jawab `23/1 1.1` hai.

Aur all-out wala example, `W W 1 W W W wd W W W W W 4 6`: pehle 12 tokens 10 wickets, 2 runs (`1` aur wide) aur 11 legal balls dete hain. Jab loop `4` par pahunchta hai, `wickets` pehle se 10 hai, to wo ruk jaata hai. Jawab `2/10 1.5` hai.

> **Note:** Java me tokens ko `tok.equals("W")` se milao, `tok == "W"` se nahi. `StringTokenizer` se mila token naya `String` object hai, to letters milne par bhi `==` false hai, aur har `W` digit wali branch me gir jaata.

Ek galat raasta jo dekhna chahiye: kai log jo pehla program likhte hain wo overs ko "ek token, ek ball" se ginta hai. Bina extras wali line par ye sahi hai, to jo pehla jaldi ka test wo aazmaate hain wo pass ho jaata hai. Phir wide ya no-ball wali line aati hai, aur overs aage bhaag jaate hain. Wajah cricket ka niyam hai: wide ya no-ball **dobara daali jaati hai**, to wo over ki chhe balls me se nahi. **Seekh: ginne se pehle poochho ki theek kya gin rahe ho. Yahan legal balls, tokens nahi.**

Doosra galat raasta: `nb4` dekh kar sochna "ye nb se shuru hota hai, to no-ball hai, 1 run". Niyam kehta hai ki batter ne us par 4 bhi banaye. Token ke sirf pehle do characters padhne se teesra kho jaata hai. **Seekh: jab token me optional hisse hon, to uski length jaancho aur har hissa padho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya all-out jaanch loop ke **upar** hai, token use hone se pehle? Haan. Tab 10th wicket ginta hai aur agla token pehla chhoota hua hai.
- Kya `wd`, `nb` aur `nbK` runs jodte hain par legal ball **nahi**? Haan.
- Kya `nbK` `1 + K` jodta hai? Haan: no-ball ka 1, aur `tok[2] − '0'` se `K`.
- Kya `W` ek legal ball jodta hai aur koi run nahi? Haan.
- Kya overs `legal / 6` aur `legal % 6` hain, taaki 6 legal balls `1.0` print karein? Haan.
- Java me kya tokens `equals` se milaye? Haan.

Likhne se pehle kuch mushkil tokens ko haath se branches me chalana madad karta hai, taaki pakka ho ki har ek wahin pahunche jahan table kehti hai:

- `W`, `"W"` ke barabar hai: pehli branch. Ye kabhi digit wali branch tak nahi pahunchta, jahan `'W' − '0'` 39 runs jod deta.
- `wd`, `"wd"` ke barabar hai: doosri branch, 1 run.
- `nb` `n` se shuru hota hai aur length 2 hai: teesri branch, 1 run aur kuch nahi.
- `nb6` `n` se shuru hota hai aur length 3 hai: teesri branch, `1 + 6 = 7` runs.
- `0` upar me se kuch nahi: aakhri branch, 0 runs, aur **phir bhi legal ball**. Dot ball score nahi badalti par over ko aage badhati hai.

Input ke size par: line me `10^5` tokens ho sakte hain, lagbhag `4·10^5` characters. Ise ek baar `getline` / `nextLine` / `sys.stdin.readline()` se padho, phir todo. Dheemi input calls se character-dar-character padhna, ya har token ko alag line ki tarah list banana, zaroori nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ball-dar-ball chalte dekhte hain: har token ke baad score aur overs.

[[visual:cricket-ball-by-ball-score-dry-run]]

### Time complexity kya hai?

Har token ek baar dekha jaata hai, aur har baar kuch hi character checks hote hain, to `n` tokens ke liye Time complexity `O(n)` hai, ya length `L` ki line ke liye `O(L)`. Jaldi rukna ise sirf tez kar sakta hai.

### Space complexity kya hai?

`O(1)` extra: teen counters. Padhte waqt line khud `O(L)` leti hai.

### Dilchasp observations

- **Niyamon ki table hi program hai.** Paanch rows, teen columns. Table likhne ke baad code ki har branch uski ek row thi.
- **Pehle character se tarah pehchaanna** isliye chalta hai kyunki tarahein aise chuni gayi hain ki koi do ek hi pehla character share nahi karti, sirf do no-ball roopon ko chhodkar, jo length se alag hain.
- **Overs shesh ke saath bhaag hain.** Haath ki ginti "6 balls, phir naya over" theek `/ 6` aur `% 6` hai. Ginti wale loop ko bhaag ki tarah dekhna kaam ki aadat hai.
- **Rukne ka niyam loop ke upar aata hai.** Neeche rakhne par 10th wicket ke baad wala token bhi gin jaata.
- Brute force aur optimal hal ek hi kaam alag dhaanche me karte hain: kai seedhe pass, ya kai counters wala ek pass.
- Scorer ki line paanch words ki ek chhoti bhasha hai. Ise padhna wahi hunar hai jo kisi bhi command line ya log file ko padhne me lagta hai: todo, har word ki tarah pehchaano, aur uspar kaam karo.

### Aam galtiyan

- Wides aur no-balls ko legal balls ginna, jisse overs zyada aate hain.
- `nb4` ko 1 run wali saadi no-ball padhna.
- All-out niyam ko nazarandaaz karna, jisse score 12 wickets tak dikha sakta hai.
- `% 7` se balls gin kar ya aage le jaane se pehle print karke `1.0` ki jagah `0.6` print karna.
- Java me tokens ko `==` se milana.
- Token use karne ke baad all-out niyam jaanchna, jo ek token zyada gin leta hai.

### Edge cases jo hamare tests jaanchte hain

Har tarah ka ek akela token wali line, sirf wides wali line, bina wicket wali line, aisi line jisme 10th wicket aakhri token hai, aisi line jisme 10th wicket ke baad kai tokens hain, aisi line jiski legal balls theek poore overs hain, kai `nb4` aur `nb6` wali lines, aur `10^5` tokens ki lines.

### Har galat program kaise pakda jaata hai

- Extras ko legal balls ginna pehle hi sample par fail hota hai: uske 10 tokens sirf 7 legal balls hain, to ye `1.1` ki jagah `1.4` print karta hai.
- `nb4` ko 1 run padhna bhi pehle sample par fail hota hai: score 23 ki jagah 19 aata hai.
- All-out niyam chhodne ko aisi line chahiye jisme 10th wicket ke baad tokens hon: doosra sample, aur kai wickets wale kai generated tests.

### Submit karne se pehle ek chhota self-test

Teen chhoti lines lagbhag har niyam jaanch leti hain, aur inhe dimaag me hi nikaal sakte ho:

- `wd nb` ko `2/0 0.0` print karna chahiye: ek bhi legal ball ke bina runs.
- `0 0 0 0 0 0` ko `0/0 1.0` print karna chahiye: chhe dot balls ek poora over hain.
- `W W W W W W W W W W 6` ko `0/10 1.4` print karna chahiye: das wickets das legal balls hain, aur unke baad ka `6` chhoot jaata hai.

Agar tumhara program ye teeno aur dono samples sahi deta hai, to bacha hua khatra zyaadatar input padhne me hai.

### Interview follow-ups

- "Wides par bhi runs ho sakte hain, jaise boundary tak gayi wide ke liye `wd4`." `wd` ko `nb` ki tarah lo: 1 aur digit, agar ho, aur phir bhi legal ball nahi.
- "Har over ke ant par score print karo." Legal ball ke baad jab `legal % 6` 0 ho jaaye, abhi ka `runs/wickets` print karo.
- "Sabse achha over bhi dhoondho: ek over me sabse zyada runs." `runs_this_over` rakho, har token par usme jodo, aur over khatam hone par use best se milao aur reset karo.
- "Innings 20 overs ke baad bhi khatam hoti hai." Loop ke upar doosra rukne ka niyam jodo: `legal == 120` par ruko.

**Reflection naye idea ko purane se jodta hai: ye phir se word todne ka pattern hai, par ab har word ek niyam leke aata hai, aur overs ginti ko chhe-chhe ke groups me badalne wali purani bhaag-aur-shesh trick hain.**
