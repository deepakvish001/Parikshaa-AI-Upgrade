## Samasya

**Members ek doosre se baat karein, jabki har ek sirf room ko jaanta hai.**

```text
Input               Output
7                   yes
user asha a         yes
user ravi a         yes
user meera a        2
say asha hi         yes
tell ravi asha ok   no
tell ravi zoya ok   ravi:ok
inbox asha
```

asha `hi` kehti hai, aur room ravi aur meera par `receive` call karta hai. Whisper ko room mein asha milti hai, zoya nahi milti.

## Samasya samjho

- `Room` aur `Member` ek doosre ko sirf interface ki tarah jaante hain. Isliye tumhara user program ke room mein chalta hai, aur program ka bot tumhare room mein.
- Kaun maujood hai ye room ki baat hai. Kya suna ye user ki baat hai.
- `receive` aisa code chalata hai jo tumne nahi likha, aur wo room ko phir call kar sakta hai.

> **Note:** Ye mediator pattern hai: kai objects ek ke zariye baat karte hain, aur koi doosron ko apne paas nahi rakhta.

## Hal tak pahuncho

### Example 1: hostel ka shaam wala chat

Room mein dev, ek bot aur tara hain. dev `bye` kehta hai. Room note karta hai ki bot aur tara ko sunna hai. Bot sunta hai aur nikal jaata hai. tara note mein hai, isliye wo bhi sunti hai, aur jawab 2 hai.

**Kyun ye example?** Chalte chalte list badal jaati hai, par note nahi badalta.

### Brute force

Har user ko baaki users ki list de do. Tab 50 logon mein ek naya chehra 50 lists badalta hai, aur har tarah ke member ko wahi kaam dohrana padta hai.

### Optimal

Room ek hi list rakhta hai, join hone ke kram mein. User apna naam aur text apne room ko deta hai. Room pehle copy banata hai ki kise sunna hai, phir har ek ko call karta hai. User ko delivery ka koi niyam nahi pata, aur room ko inbox ka kuch nahi pata, isliye dono akele badal sakte hain.

```text
   «interface»                         «interface»
     Room  <------------ knows ------   Member
  join, leave                         name, receive
  broadcast, whisper                    ^      ^
     ^        ^                         |      |
     |        |                       User    Bot (the program's)
 ChatRoom   TapRoom (the program's)   say, tell, inbox
     |
     +--- 0..* Member, in order of joining
```

## Code likho

Ek `ChatRoom` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for a message hai aur extra space O(m) hai.

Aam galti: `receive` call karte hue asli list par hi chalna. Jab tak members sirf text rakhte hain, chalta hai. Jo pehla member `receive` ke andar hi nikal gaya, uske baad wale ka message chhoot jaata hai, ya program ruk jaata hai.

**Jab bahut se objects ko baat karni ho, unhe baat karne ki ek jagah do aur list usi jagah ke paas rakho.**
