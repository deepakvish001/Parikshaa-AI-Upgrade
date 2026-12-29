## Samasya

**Ek tower runway use de jise us pal sabse zyada zaroorat hai.**

```text
Input                Output
10                   cleared
plane ai1 90 north   wait
plane go2 60 north   wait
plane uk3 30 north   ai1 | uk3 go2
land ai1             yes
land go2             runway
land uk3             parked
list north
leave ai1
state uk3
state ai1
```

ai1 ko khaali runway milta hai. Baaki ke need 40 aur 70 hain, isliye uk3 pehle jaata hai, jabki usne baad mein maanga tha.

## Samasya samjho

- Runway kiske paas hai aur kaun wait kar raha hai, ye sirf tower jaanta hai.
- Aircraft ko kitni jaldi hai, ye sirf aircraft jaanta hai. Tower poochta hai aur fuel kabhi nahi dekhta.
- `onCleared()` aise code mein call hai jise tum nahi jaante. Wo seedha tower par wapas aa sakta hai.

> **Note:** Tower ek mediator hai jiske paas dene ko ek hi cheez hai: planes ek doosre se kabhi nahi poochte ki pehle kaun.

## Hal tak pahuncho

### Example 1: pahaadon ka chhota airfield

Ek plane runway par hai. Need 30 wala plane aur need 40 wala drone wait karte hain. Plane 20 fuel jalata hai aur 50 par hai. Runway khaali hota hai: tower dono se poochta hai, 50 aur 40, aur plane jaata hai. Tower ne 30 likh rakha hota to drone jaata.

**Kyun ye example?** "Agla kaun" ka jawab tower ko koi call aaye bina badal jaata hai.

### Brute force

Har plane baaki sabko rakhe aur need khud milaye. Tab har naye plane ki khabar sabko deni padti hai, aur do planes dono soch sakte hain ki agla wahi hai.

### Optimal

Aircraft ko maangne ke kram mein rakho aur chunne ke waqt sabse bada need lo; barabar need ko stable sort sambhal leta hai. Ek private method runway deta hai: chune hue ko list se hatao, runway par likho, aur call sabse aakhir mein. `request` aur `release` dono yahi istemal karte hain.

```text
   «interface»                          «interface»
      Tower   <------- asks --------     Aircraft
  request, release                      name, need
  cancel                                onCleared
      ^                                  ^      ^
      |                                  |      |
 ControlTower ---- onCleared ----->    Plane   Drone (the program's)
  onRunway: 0..1 Aircraft              burn, land, leave
  waiting:  0..* Aircraft              divert, state
```

## Code likho

Ek `ControlTower` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w log w) for a release hai aur extra space O(w) hai.

Aam galti: Runway likhne se pehle `onCleared()` call karna. Drone usi call ke andar release karta hai, tower use abhi jaanta nahi aur mana karta hai, phir us drone ko likh leta hai jo kab ka ja chuka. Runway band rehta hai.

**Faisla karte waqt poocho, aur kisi ko call karne se pehle apni haalat poori karo.**
