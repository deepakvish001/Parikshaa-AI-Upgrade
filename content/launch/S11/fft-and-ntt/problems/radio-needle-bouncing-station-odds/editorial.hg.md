## Samasya

**Kinaron par takrane ke saath k random jumps ke baad har position ka chance nikalo.**

```text
Input     Output
3 2 9 1   499122177 0 499122177
1
```

3 me position 2 se sui beech aur kinare ke beech badalti rehti hai. 9 turns ke baad wo kisi ek kinare par hai, har ek 1/2 chance se.

## Samasya samjho

- Jump length list se chuni jaati hai, to dohrai gayi length zyada mumkin hai.
- Left aur right barabar mumkin hain.
- Takrane par bache kadam wapas jaate hain, dono kinaron par.

> **Note:** Sabse bada jump m − 1 hai, to ek turn me zyada se zyada ek takkar hoti hai.

## Hal tak pahuncho

### Example 1: chhote dial par aaina

m = 4 lo aur labels 1 2 3 4 3 2 ko 6 jagahon ke circle par likho. Dial par position 3 se daayein 2 ka jump 4 tak jaata hai aur takra kar 3 par aata hai. Circle par sui bas 2 jagah aage chalti hai, label 4 ke paar, aur label 3 par rukti hai.

**Kyun ye example?** Isse dikhta hai ki takkar ka matlab bas mirror copy me aage chalte rehna hai.

### Brute force

Turns ek ek karke lagao. k = 10^9 par ye kabhi khatam nahi hoga.

### Optimal

Dial aur uski mirror image ko 2m − 2 jagahon ke circle par rakho. Har jagah par wo position likho jiski wo copy hai. Left aur right barabar mumkin hain, isliye circle par d kadam chalna labels par wahi asar karta hai jo dial par takrane wala jump. Circle me deewar nahi, to har jagah ek hi shift niyam hai: ek polynomial jiske indices modulo 2m − 2 hain. Repeated squaring se uski power k nikalo: har product ek convolution hai, aur upar wala aadha neeche wale me jud jaata hai. Aakhir me har andar wali position apni do circle jagahein jodti hai, aur har kinare ki ek hi hai.

## Code likho

Input padho, `needleOdds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-needle-bouncing-station-run]]

Time complexity O(m log m log k) hai aur extra space O(m) hai.

Aam galti: dono kinaron ko bhi do circle jagah dena, jisse wo do baar gine jaate hain.

**Reflecting deewar gayab ho jaati hai agar mirror image me chalte jao, aur circle convolution ke liye aasaan hai.**
