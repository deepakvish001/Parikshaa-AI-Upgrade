## Samasya

**Room 12 Sunday tiffin ka bill khaane walon me baant-ta hai. Har ek `total / people` deta hai. Starter galat variable se divide karta hai, isliye jab koi ghar nahi gaya tab crash hota hai aur baaki dinon me galat share chhaapta hai. Galti dhoondho aur theek karo.**

```text
Input:  360 4 0
Output: 90
```

Is baar pehli cheez jo dikhti hai wo galat line nahi hai. Wo Runtime Error hai: program beech me ruk jaata hai.

## Samasya samjho

Ye "bug theek karo" wala sawaal hai, aur bug ek crash hai. Runtime Error program chalte waqt hota hai. Is stage par jo milega wo hai division by zero. Whole number ko 0 se divide karne ka koi jawab nahi, isliye program aage nahi badh sakta.

> **Note:** Crash ka fix kabhi "error chhupao" nahi hota. Fix ye dhoondhna hai ki kaunsi value zero thi, aur aapka code usse divide kyun karta hai.

**Input.** Ek line me 3 whole numbers: `total` (1 se 100000), `people` (1 se 100) aur `absent` (0 se 100). `total` hamesha `people` ka multiple hai. Starter ne teeno 3 pehle hi padh liye hain.

**Output.** Ek number: har khaane wale ka share, `total / people`.

**Starter.** Ye C++ version hai. Baaki languages me bhi yahi lines hain.

```cpp
int share = total / absent;
cout << share << "\n";
```

Pehla kadam: starter ko dono samples par chalao aur milao.

| Test | Expected | Starter deta hai |
|---|---|---|
| `360 4 0` | `90` | Runtime Error |
| `600 5 2` | `120` | `300` |

**Error padho.** C++ `Floating point exception` ke saath rukta hai. Whole numbers ke liye bhi ye "floating point" kehta hai; ise "zero se divide hua" padho. C++ line number nahi deta, to code me har `/` dekho. Java `ArithmeticException: / by zero` kehta hai aur line bhi batata hai. Python `ZeroDivisionError` kehta hai. JavaScript crash hi nahi karta: wo `Infinity` chhaapta hai, jo bas ek galat jawab hai.

Sirf ek `/` hai: `total / absent`. Pehle sample me `absent` 0 hai. Isse crash samajh aata hai. Doosra sample aur bhi kuch dikhata hai: jab `absent` 0 nahi hai tab bhi jawab galat hai. To problem sirf "zero" nahi hai. Problem ye hai ki hum galat cheez se divide kar rahe hain.

## Hal tak pahuncho

Chalo kuch bills ka sahi share nikaalte hain.

**Udaharan 1:** `360 4 0` → 360 / 4 = `90`. Starter crash hota hai.

Kyun ye example? Ye pehla sample hai, aur isme `absent` = 0 hai. Yahi test crash dikhata hai.

**Udaharan 2:** `600 5 2` → 600 / 5 = `120`. Starter 600 / 2 = `300` chhaapta hai.

Kyun ye example? Ye crash nahi hota, phir bhi galat hai. Ye saabit karta hai ki bug variable ke chunav me hai, sirf zero me nahi.

**Udaharan 3:** `50 5 5` → 50 / 5 = `10`. Starter bhi `10` chhaapta hai.

Kyun ye example? Yahan `absent` aur `people` baraabar hain, to buggy line kismat se sahi jawab deti hai. Program kuch tests pass karke bhi galat ho sakta hai. Isiliye judge bahut se tests chalata hai.

**Udaharan 4:** `720 6 3` → 720 / 6 = `120`. `people + absent` se divide karne par 720 / 9 = `80` aata hai.

Kyun ye example? Ye ek lalchane wala half-fix pakadta hai, jo neeche dekhenge.

**Observations.**

- Share khaane walon ka hai. Jo members ghar gaye, wo nahi dete.
- `people` kam se kam 1 hai, to `total / people` kabhi zero se divide nahi karta.
- `absent` extra jaankari hai. Sahi program use padhta hai aur use nahi karta.

Crash ke liye tareeka:

1. Sample par chalao aur error message padho.
2. Line dhoondho: code me har `/` shak ke ghere me hai.
3. Poochho kaunsi value zero thi, aur kyun.
4. Ek cheez theek karo.
5. Har sample dobara chalao.

### Brute force

Brute force tareeka hai starter ko bhool kar program shuru se dobara likhna. Ek bahut seedha version bill ko sikkon ki tarah baant-ta hai: har round me har khaane wale ko 1 rupaya milta hai, jab tak paise khatam na ho jaayein. Rounds ki ginti hi share hai.

```text
share ← 0
left ← total
WHILE left ≥ people:
    left ← left − people
    share ← share + 1
PRINT share
```

Ye sahi jawab deta hai, aur kabhi divide hi nahi karta. Par ye dheema hai, 1 insaan hone par 100000 rounds tak, aur sawaal ki zaroorat se bahut zyada code hai. Ye asli seekh bhi chhod deta hai: humne kabhi nahi poocha ki starter crash kyun hua.

### Optimal

Optimal tareeka targeted fix hai. Error ne akele `/` ki taraf ishaara kiya. Humne poocha "`absent` zero kyun hai?" Jawab: kyunki koi ghar nahi gaya, jo bilkul normal hai. To `absent` ke liye zero theek value hai. Asli galti `absent` se divide karna hi hai. Ek shabd badlo:

```text
share ← total / people
PRINT share
```

Dono samples chalao: `90` aur `120`. Dono match.

**Ek galat raasta.** Ek aam half-fix hai `total / (people + absent)`. Ab crash nahi hota, kyunki `people` kam se kam 1 hai. Ye pehla sample bhi pass karta hai, jahan `absent` 0 hai. Par `600 5 2` par ye 600 / 7 = `85` chhaapta hai, aur `720 6 3` par `80`. Ghar gaye members ne khaaya nahi, to wo division me nahi hone chahiye. **Seekh: crash ko gayab karna bug theek karna nahi hai.**

**Ek aur galat raasta.** Kuch learners test karte waqt input hi badal dete hain taaki `absent` kabhi 0 na ho. Program unke tests par "chalta" hai aur judge par crash hota hai. Code ke hisaab se test kabhi mat badlo.

## Code likho

Theek kiya program starter hi hai, bas ek shabd badla hua. Submit se pehle ye check karo:

- Kya division `total / people` hai, `people` me kuch joda nahi?
- Kya maine `absent` = 0 wala sample chalaya, aur `absent` > 0 wala bhi?
- JavaScript me, kya check kiya ki output number hai, `Infinity` nahi?
- Kya maine teeno 3 numbers padhna jaari rakha, chahe `absent` use nahi hota?

[[code-tabs]]

> **Note:** Hum `absent` phir bhi padhte hain, kyunki wo input me hai. Yahan use chhod dene par bhi numbers sahi padhe jaate, par aage ke sawaalon me input chhodne se aksar uske baad ki har value khisak jaati hai.

## Jaancho aur seekho

Chalo theek kiye code ka sample `360 4 0` par dry run karte hain.

[[visual:tiffin-share-dry-run]]

| Kadam | total | people | absent | share | chhapa |
|---|---|---|---|---|---|
| read | 360 | 4 | 0 | – | – |
| divide | 360 | 4 | 0 | 90 | – |
| print | 360 | 4 | 0 | 90 | `90` |

**Time complexity (samay) kya hai?** Theek kiye program ke liye O(1): ek division. Brute force O(total / people) hai, kyunki ye share ke har rupaye ke liye ek round chalata hai.

**Space complexity kya hai?** O(1). Chaar whole numbers.

**Dilchasp observations.**

- Error ne bataya kahan dekhna hai, par ye nahi ki kya karna hai. Sawaal "ye zero kyun hai?" ne bataya kya karna hai.
- Galat program kuch tests par kismat se sahi ho sakta hai, jaise `50 5 5`.
- Ek hi bug har language me alag dikhta hai: C++, Java, C aur Python me crash, aur JavaScript me ajeeb sa `Infinity`.

**Aam galtiyan.**

- `people + absent` se divide karna.
- Sirf wahi inputs test karna jahan `absent` 0 nahi hai.
- Value zero kyun hai ye poochne ki jagah crash chhupane ki koshish.
- Padhte waqt order ulat dena, jisse jis variable se divide karte ho usme koi aur number aa jaata hai.

**Related sawaal.** `debug-line-left` try karo (extra output se Wrong Answer), phir `two-bugs-fee-slip` (ek program, dhoondhne ke liye 2 bugs).

**Interview follow-up.** "Agar share whole number na ho to?" Tab tay karna padega ki round kaise karein, aur C++ ya Java me `total / people` point ke baad wala hissa gira dega. Ye aage ke stage me decimals ke saath milega.

> **Note:** Apni galti-diary me likho: "galat variable se divide kiya". Uske saath wo sawaal likho jo har crash par poochna hai: ye value zero kyun hai?

**Error padho, `/` dhoondho, poochho value zero kyun hai, sahi variable chuno, har sample dobara chalao.**
