## Samasya

**Aisi ek class likho jo do vaade nibhaye, aur aisa house jo har vaade ko alag se istemal kare.**

```text
Input                  Output
7                      1430
alarm desk 1430 both   10
wake desk 5            1
now desk               0
advance 20
times
rings
rings
```

Clock aadhi raat paar karke 10 tak jaate hue minute 5 par pahunchti hai, isliye ek baar bajti hai. Rings lene se ginti 0 ho jaati hai.

## Samasya samjho

- Wall clock ka rings se koi lena dena nahi, aur door bell ka koi time nahi. Isliye interfaces do hain.
- `addClock` aur `addAlarm` role batate hain. Device ki class sirf ye batati hai ki kya ho sakta tha.
- Alarm side wahi time padhti hai jo clock side badhati hai, isliye dono ek object mein rehte hain.

> **Note:** Bade interface ko uske users ke hisaab se chhote hisson mein baantna interface segregation kehlata hai.

## Hal tak pahuncho

### Example 1: ek lamba weekend

Alarm clock 300 par hai aur alarm 360 par. 3000 minute ke advance mein pehli ring tak 60 lagte hain. 2940 bachte hain, yaani do poore din aur thoda, isliye 3 rings hain. Time 420 hai.

**Kyun ye example?** Ek call mein kai rings ho sakti hain, isliye haan ya na kaafi nahi hai.

### Brute force

Saare methods wala ek `Device` interface banao. Phir `WallClock` aur `DoorBell` aise methods bharte hain jinka koi matlab nahi, aur house un sabko call karta hai.

### Optimal

`AlarmClock` ek private time par dono interfaces implement karti hai. `House` clocks ki ek list aur alarms ki ek list rakhta hai, aur wahi object dono mein ho sakta hai. `advance` mein agli ring tak ke minute nikalo, phir uske baad har poore din ki ek ring jodo.

```text
     «interface»                         «interface»
        Clock                               Alarm
    now, advance                 wakeAt, off, takeRings
     ^   ^    ^                      ^          ^
     |   |    +---- AlarmClock ------+          |
     |  SlowClock                            DoorBell
  WallClock

  House ---- 0..* ----> Clock        House ---- 0..* ----> Alarm
  addClock, addAlarm, advance, times, rings
```

## Code likho

Ek `House` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) for a house call hai aur extra space O(d) hai.

Aam galti: `addClock` ke andar poochna ki ye clock alarm bhi hai kya. Phir house aisi rings ginta hai jo kisi ne usse ginne ko nahi kaha.

**Har user ko sirf wahi side dikhao jo use chahiye.**
