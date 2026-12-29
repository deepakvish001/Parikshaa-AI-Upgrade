## Samasya

**Hub ko har kism ki gaadi ke saath chalne do, har ek se sirf uski capabilities maangkar.**

```text
Input           Output
8               in
bus red 3       in
truck big 100   2
arrive red      0
arrive big      red
people 5        big
goods 60
can board
can load
```

Bus mein 3 seats hain, isliye 2 log bachte hain. Truck saamaan leta hai. `can board` bus ka naam deta hai jabki wo bhari hai, kyunki capability aur khaali jagah ek cheez nahi.

## Samasya samjho

- `Vehicle` mein sirf wo hai jo sabke liye sach hai: ek naam. Baaki sab chhote interfaces hain.
- Gaadi batati hai kitna liya. Hub wo number kabhi khud nahi nikalta, isliye jodi wali boat koi khaas case nahi.
- Van mein do capabilities unhi places ko chhooti hain, isliye ek hi number dono ke kaam aana chahiye.

> **Note:** Interface ke saath `isinstance` pichhle problems ki galti jaisa dikhta hai. Farak sawaal mein hai: vaada poochha ja raha hai, class nahi.

## Hal tak pahuncho

### Example 1: ek baarish wali shaam

2 places wali van 6 seats wali boat se aage khadi hai. 25 kilo van ki dono places bhar dete hain. Phir 5 log aate hain. Van se poochha jaata hai aur wo 0 leti hai, boat ko 5 offer hote hain aur wo 4 leti hai. Ek bachta hai.

**Kyun ye example?** Bhari hui van se bhi poochha jaata hai, aur boat apni jagah se kam log leti hai.

### Brute force

Hub mein likh do ki kin classes ke paas seats hain, kaun saamaan leti hain aur kaun charge hoti hain. Phir har nayi gaadi hub ko teen jagah badalti hai, aur ek jagah jaldi hi chhoot jaati hai.

### Optimal

Aane ke kram mein ek list rakho. Call par interface wali gaadiyan chuno, jo bacha hai offer karo, jawab ghatao aur 0 par ruko. Teeno calls yahi ek chaal istemal karti hain, aur `whoCan` bhi wahi chunaav.

```text
             Hub ------ 0..* ------> «interface» Vehicle: name
   arrive, leave, seatPeople,             ^
   loadGoods, givePower, whoCan           | every vehicle
                                          |
              Bus   Truck   Van    Boat (program's)   Cycle (program's)
  «Seats»      x             x      x
  «Cargo»            x       x
  «Charges»                  x      x
```

## Code likho

Ek `Hub` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(v) for a call hai aur extra space O(v) hai.

Aam galti: Aate hi har gaadi ko `if`, `else if` se ek group mein daalna. Van teen groups ki hai, aur jo pehla fit hota hai wo baaki do ko chhupa deta hai.

**Ye poocho ki object kya kar sakta hai, ye nahi ki uska naam kya hai.**
