## Samasya

**Ek thermometer `C` degree Celsius dikhata hai (−50 ≤ C ≤ 100, hamesha 5 ka multiple). Wahi temperature Fahrenheit me, `F = C × 9 / 5 + 32`, poore number ki tarah chhapo.**

```text
Input:  25
Output: 77
```

Formula ek line ka hai. Poori problem us line ko aise likhne ke baare me hai ki computer steps sahi order me kare, whole numbers ke saath.

## Samasya samjho

Bounds dekho, aur formula ke andar chhupe 3 steps bhi.

**Input.** Ek poora number `C`, aapke liye pehle se padha hua.

- Kya `C` negative ho sakta hai? **Haan**, −50 tak. Shimla ki sardi ki raat bahut thandi ho sakti hai.
- Kya `C` koi bhi number hai? **Nahi.** Ye hamesha 5 ka multiple hai: −50, −45, …, 95, 100.
- Kya sab kuch `int` me fit hota hai? **Haan.** Sabse badi beech ki value 100 × 9 = 900 hai.

**Output.** Ek poora number, Fahrenheit me temperature. Ye bhi negative ho sakta hai, jaise −50 °C ke liye −58. Koi unit nahi, koi decimal point nahi.

**Process.** Formula me 3 steps hain: 9 se guna, 5 se bhaag, 32 jodo. Maths class me "× 9" aur "/ 5" ka order maayne nahi rakhta. Whole numbers wale code me ye bahut maayne rakhta hai.

> **Note:** "C 5 ka multiple hai" wala niyam kyun hai? Agar `C` 5 ka multiple hai, to `C × 9` bhi 5 ka multiple hai, isliye `C × 9 / 5` me koi remainder nahi. Jawab exact hai. `C = 3` jaisi value ke liye asli jawab 37.4 hai, aur whole-number program 37 chhaapta.

## Hal tak pahuncho

Chalo kuch readings haath se badalte hain, ek ek step karke.

**Udaharan 1:** `25` → `77`

Kyun ye example? Ye pehla sample hai. 25 × 9 = 225, 225 / 5 = 45, 45 + 32 = 77. Har step ek poora number hai.

**Udaharan 2:** `-40` → `-40`

Kyun ye example? Ye doosra sample hai. −40 × 9 = −360, −360 / 5 = −72, −72 + 32 = −40. Negative input negative jawab deta hai, aur yahan dono scales milte hain.

**Udaharan 3:** `0` → `32`

Kyun ye example? Paani 0 °C par jamta hai, jo 32 °F hai. Guna aur bhaag 0 dete hain, aur sirf + 32 bachta hai. Dhyan do ki ye case order wala bug nahi pakad sakta, kyunki 0 guna kuch bhi 0 hai.

**Udaharan 4:** `-50` → `-58`

Kyun ye example? Sabse chhota input. −50 × 9 = −450, −450 / 5 = −90, −90 + 32 = −58. Ye har wo galat order pakadta hai jo hum neeche dekhenge.

**Observations.**

- Har 5 °C bilkul 9 °F hai. 9 aur 5 yahin se aate hain.
- 0 °C 32 °F hai, isiliye hum aakhir me 32 jodte hain.
- Jawab −58 se 212 tak jaata hai. Dono kinare tests me hain.

### Brute force

Thermometer ke saath chalo. Sabse neeche wale nishaan, −50 °C, se shuru karo, jo −58 °F hai. Har nishaan upar 5 °C zyada aur 9 °F zyada hai. `C` par ruko.

```text
cel ← −50, fah ← −58
WHILE cel < C:
    cel ← cel + 5
    fah ← fah + 9
PRINT fah
```

Ye sahi hai, kyunki 2 scales fixed steps me saath chalte hain. Par isme loop chahiye, jo aapne nahi seekha, aur ek starting point jo yaad hona chahiye. Formula chhota hai aur kisi bhi start ke liye chalta hai.

### Optimal

```text
READ C
F ← C * 9 / 5 + 32
PRINT F
```

Precedence is line ko jaisi likhi hai waisi hi safe banata hai. `*` aur `/` ek hi level par hain, isliye left se right chalte hain: pehle `C * 9`, phir `/ 5`. Phir `+ 32` aakhir me chalta hai, kyunki `+` neeche wale level par hai.

**Ek galat mod.** `F = 9 / 5 * C + 32`. Maths me ye wahi formula hai. Code me `9 / 5` pehle chalta hai, aur whole numbers ke saath ye 1 hai, 1.8 nahi. To program `1 * C + 32` nikalta hai. `25` ke liye ye 77 ki jagah 57 chhaapta hai. Judge Wrong Answer kehta hai.

> **Note:** Whole numbers ke saath **bhaag se pehle guna karo**. Pehle bhaag dene se decimal hissa jaldi phenk diya jaata hai, aur baad me guna karne se wo nuksaan aur bada ho jaata hai.

**Ek aur galat mod.** `F = (C + 32) * 9 / 5`. Ye 32 shuru me jodta hai, aakhir me nahi. Ye formula ke steps ko ulat-pulat kar deta hai. `25` ke liye ye 57 × 9 / 5 = 102 deta hai. 32 guna aur bhaag ke baad jodna hai.

**Teesra galat mod.** Python me `C * 9 / 5 + 32` `77.0` chhaapta hai, kyunki Python ka `/` hamesha decimal deta hai. Value sahi hai, par output poora number nahi, isliye match nahi hota. `//` use karo.

## Code likho

Kaam ki ek line. Submit se pehle check karo:

- Kya line 5 se bhaag dene se pehle 9 se guna karti hai?
- Kya 32 aakhir me juda hai, `C + 32` ke aas paas bina brackets ke?
- Python me kya main `//` use karta hoon taaki jawab `77` chhape?
- Kya negative inputs apne minus sign ke saath chhapte hain?
- Kya maine `0`, `-40`, `-50` aur `100` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `25` par dry-run karte hain.

[[visual:weather-club-dry-run]]

| Step | c | c * 9 | / 5 | f | printed |
|---|---|---|---|---|---|
| read | 25 | – | – | – | – |
| convert | 25 | 225 | 45 | 77 | – |
| print | 25 | 225 | 45 | 77 | `77` |

Ab kaagaz par `25` ke liye galat formula try karo: 9 / 5 = 1, 1 × 25 = 25, 25 + 32 = 57. Ek jaldi wale division ne jawab 20 degree badal diya.

**Time complexity (samay) kya hai?** O(1). Ek guna, ek bhaag, ek jod aur ek print. Brute force O(C + 50) hai, neeche wale nishaan se har 5 degree ke liye ek step.

**Space complexity kya hai?** O(1): 2 boxes, `c` aur `f`.

**Dilchasp observations.**

- `C / 5 * 9 + 32` bhi yahan sahi jawab deta hai, kyunki `C` 5 ka multiple hai, isliye `C / 5` kuch nahi khota. Doosri values ke liye ye toot jaata. Pehle guna karna wo aadat hai jo hamesha safe hai.
- Negative numbers ke saath C++ aur Java 0 ki taraf kaatte hain. Yahan division exact hai, isliye isse kabhi fark nahi padta. Python ka `//` neeche round karta hai, jo yahan bhi exact hai.
- −40 akela temperature hai jo dono scales par ek jaisa hai.

**Aam galtiyan.**

- `9 / 5 * C + 32`, jo `C + 32` deta hai.
- 32 bahut jaldi jodna.
- Python me `/`, jo decimal chhaapta hai.
- Sirf 0 se test karna, jo har order wala bug chhupa deta hai.

> **Note:** Jis test me ek input 0 ho, wo bug chhupa sakta hai, kyunki 0 guna kuch bhi 0 hai. Hamesha ek normal value aur ek negative value ka test bhi jodo.

**Related problems.** `rectangle-area-perimeter` dikhata hai ki ek missing bracket formula kaise badal deta hai. `percentage-of-marks` yahi niyam, bhaag se pehle guna, whole numbers ke saath percentage nikalne ke liye use karta hai.

**Interview follow-up.** Fahrenheit se wapas Celsius kaise jaoge? `C = (F − 32) * 5 / 9`. Yahan brackets zaroori hain, kyunki 32 pehle ghatana hai. Aur agar `F − 32` 9 ka multiple na hota, to aapko tay karna padta ki round kaise karein, kyunki whole-number division jawab kaat deta.

**Whole numbers ke saath bhaag se pehle guna karo: `C * 9 / 5 + 32` sahi hai, aur `9 / 5 * C + 32` bas `C + 32` hai.**
