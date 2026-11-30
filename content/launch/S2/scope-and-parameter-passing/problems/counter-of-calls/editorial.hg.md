## Samasya

**Har din ke liye un gaadiyon ko gino jo speed limit se tez hain. Ginti ek global counter `rings` me rehti hai: `newDay()` use `0` karta hai, aur `ring(speed, limit)` jab `speed > limit` ho to `1` jodta hai.**

```text
Input                Output
2                    2
5 60                 3
72 55 60 81 40
4 40
41 39 50 45
```

Din 1 me sirf `72` aur `81`, `60` se upar hain; theek `60` wali gaadi nahi gini jaati. Din 2 me counter phir `0` se shuru hota hai, aur `41`, `50` aur `45`, `40` se upar hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya test cases koi state share karte hain?" ye sawaal bahut log bhool jaate hain, aur yahi is samasya ka bug hai.

Chalo statement ko uske **key hisson** me todte hain:

- Input me **`t` din** hain. Har din ek alag sawaal hai, uska apna jawab.
- Ek variable, **`rings`**, **har function ke bahar** declare hai. Isse wo **global** ban jaata hai: har function use dekh sakta hai, aur wo poore program tak zinda rehta hai.
- Hum **do chhote functions** likhte hain jo usi ek global dabbe ko badalte hain. `main` pehle se likha hai: wo inhe bulata hai aur `rings` print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int rings = 0;

void newDay() {
    // set the counter back to 0
}

void ring(int speed, int limit) {
    // add 1 to the counter when speed > limit
}
```

Andar ka code abhi nahi pata. Par sabse zaroori baat pata hai: **koi bhi function naya `rings` declare nahi karta**. Dono wahi use karte hain jo pehle se hai.

### Input ke baare me sawaal

- Kya kisi din koi gaadi nahi hoti? **Nahi**, har din kam se kam `1` hoti hai.
- Kya `speed` aur `limit` barabar ho sakte hain? **Haan**, aur tab alarm **nahi** bajta.
- Kul kitni gaadiyan? **Zyada se zyada `10^5`**, saare din milakar.
- Kya ginti 2^31 − 1 se upar ja sakti hai? **Nahi**, wo zyada se zyada `10^5` hai, isliye `int` theek hai.

### Output ke baare me sawaal

- Har din ke liye ek line, kram se.
- Shaant din `0` print karta hai. Ye asli jawab hai, khaali line nahi.

> **Note:** "Theek limit par" wo chhoti baat hai jo `>` aur `>=` ke beech faisla karti hai. Statement me "tez" shabd padho: `72 > 60` bajta hai, `60 > 60` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 50
51        ->  1
```

**Kyun ye example?** Ye alarm wala sabse chhota din hai: ek gaadi, limit se bas thodi upar.

```text
1 5
6
1 5
6         ->  1 then 1
```

**Kyun ye example?** Wahi din do baar. Dono baar jawab `1` hona chahiye. Agar counter reset nahi hua, to doosra din `2` print karega, kyunki usme din 1 ka alarm abhi bhi pada hai.

```text
5 60
72 55 60 81 40   ->  2
```

**Kyun ye example?** Isme limit se upar, neeche aur theek limit par gaadiyan hain, to ye tulna ko jaanchta hai. Haath se chalane ke liye hum poora pehla sample lenge, dono dinon ke saath.

Kuch observations:

- `ring` ki har call **ek** gaadi dekhti hai. Wo akele gin nahi sakti; use ek aisa dabba chahiye jo **calls ke beech bacha rahe**. Local variable har call me banta aur mitta hai, isliye wo ye dabba nahi ho sakta. Global ho sakta hai.
- Global poore program tak, dinon ke paar, zinda rehta hai. Isliye naya din shuru hone par kisi ko use saaf karna hoga. Yahi `newDay` ka kaam hai.

### Brute force

Ek pal ke liye functions bhool jao. Har din limit se upar wali speeds ikattha karo aur gino:

```python
over = [s for s in speeds if s > limit]
print(len(over))
```

Ye sahi hai. Par camera software `newDay` aur `ring` ke aas-paas bana hai: har gaadi ke liye ek call, jaise-jaise gaadiyan aati hain. Brute force ko pehle poore din ki list chahiye, isliye ye program ke chalne ke tareeke me fit nahi hota.

### Optimal

Dono functions ko global counter share karne do:

```python
rings = 0

def new_day():
    global rings
    rings = 0

def ring(speed, limit):
    global rings
    if speed > limit:
        rings += 1
```

Chalo pehle sample par haath se chalate hain, din 1 se shuru karke:

- `new_day()`: `rings = 0`.
- `ring(72, 60)`: `72 > 60`, to `rings = 1`.
- `ring(55, 60)`: nahi.
- `ring(60, 60)`: `60 > 60` false hai, nahi.
- `ring(81, 60)`: haan, `rings = 2`.
- `ring(40, 60)`: nahi. `main` `2` print karta hai.
- `new_day()`: phir se `rings = 0`.
- `ring(41, 40)`, `ring(50, 40)`, `ring(45, 40)` bajte hain; `ring(39, 40)` nahi. `main` `3` print karta hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `ring` ki pehli line me `int rings = 0;` likh dete hain. Ye compile hota hai. Par ab `ring` ke andar `rings` ek **naya local variable** hai jo global wale ko **chhupa** deta hai. Ye har call me `0` se shuru hota hai, `1` banta hai, aur call khatam hote hi mar jaata hai. Global kabhi nahi badalta, aur `main` har din `0` print karta hai. **Seekh: naam ke aage type likhne se naya dabba banta hai. Jo dabba pehle se hai use use karne ke liye sirf naam likho.**

Python me is jaal ka apna roop hai. Agar koi function `global rings` line ke bina `rings` ko **assign** karta hai, to Python tay kar leta hai ki `rings` us function ka local hai. Phir `rings += 1` ek aisa local padhne ki koshish karta hai jisme abhi koi value nahi, aur program `UnboundLocalError` ke saath crash ho jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya functions ke andar `rings` ke aage **koi** type nahi hai? Haan.
- Kya `newDay` `0` par reset karta hai? Haan, aur `main` use har din ki shuruaat me bulata hai.
- Kya jaanch `speed > limit` hai, `>=` nahi? Haan.
- Python me kya dono functions `global rings` se shuru hote hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par global counter ko dekhte hain: har reset, har alarm aur har print.

[[visual:counter-calls-dry-run]]

### Time complexity kya hai?

Har gaadi ki keemat ek call aur ek tulna hai, `O(1)`. Saare din milakar time complexity `O(sum of n)` hai.

### Space complexity kya hai?

`O(1)` extra: ek global counter, input kitna bhi bada ho.

### Dilchasp observations

- Global tab sahi auzaar hai jab **kai calls ko ek value share karni ho**, jaise ye counter. Baaki sab ke liye parameters aur return values zyada saaf hain.
- Global state **test cases ke beech** aage chali jaati hai. Jab bhi program `t` cases sambhale, poochho: agle case se pehle kya reset karna hai?
- C++ aur Java me function global ko sirf naam lekar badal sakta hai. Python pehle `global` bolne ko kehta hai, taaki global ka badlaav kabhi galti se na ho.

### Aam galtiyan

- `ring` ke andar `int rings = 0;` declare karna. Global `0` hi rehta hai.
- `newDay` me reset bhool jaana. Din 2, din 1 me jud jaata hai.
- `>=` lagana. Theek limit wali gaadiyan galti se bajti hain.
- Python me `global rings` bhool jaana. Program crash hota hai.

### Edge cases jo hamare tests jaanchte hain

Theek limit wali gaadiyan, do vyast dinon ke beech shaant din, wahi din baar-baar, pehle din bahut alarm aur phir shaant din, `10^4` chhote din, aur `10^5` gaadiyon wala ek lamba din jisme har gaadi bajti hai ya koi nahi.

### Interview follow-ups

- "Har speed band ke alarm gino (`60` se upar, `80` se upar)." Har band ka ek global counter rakho, aur sabko `newDay` me reset karo.
- "Kya global ke bina kar sakte ho?" Haan: counter ko reference se bhejo, `void ring(int speed, int limit, int& rings)`, ya `ring` ko `1` ya `0` lautane do aur `main` me jodo.

**Reflection naye idea ko purane se jodta hai: scope bas ye niyam hai ki kaun kaunsa dabba dekh sakta hai, aur global wo ek dabba hai jise sab dekh sakte hain.**
