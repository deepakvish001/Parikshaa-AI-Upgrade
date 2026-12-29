## Samasya

**Ek photo ko albums mein share karo, aur jo ek hi album ka hai use alag rakho.**

```text
Input                  Output
11                     yes
photo p1 sea           yes
photo p2 hill          yes
album trip             sea day-two
add trip p1            p1
add trip p2            yes
note trip p2 day-two   p2
show trip              no
front trip
cover trip p2
front trip
add trip p1
```

Is album mein `p2` ke caption ki jagah note dikhta hai. Koi aur na chuna jaaye tab tak pehli photo cover hai.

## Samasya samjho

- Har photo ka ek caption: badalne ke liye ek hi jagah likhna hai.
- Note album aur photo ki jodi ka hai, cover album ka.
- Photos ko objects ki tarah milate hain. Words ittefaaq se ek jaise ho sakte hain.

> **Note:** Album ki copy jaan boojh kar shallow hai: lists nayi, photos wahi.

## Hal tak pahuncho

### Example 1: school trip

`start` caption wali photo `bus` `class` aur `family` mein hai. `family` use note `ravi-waves` deta hai. Caption `morning` ho jaata hai. `class` `morning` dikhata hai, `family` ab bhi `ravi-waves`. `family` photo ko nikaal kar phir add kare to wo `morning` dikhata hai.

**Kyun ye example?** Isme share kiya hua word, apna word, aur apne word ka khatam hona teeno dikhte hain.

### Brute force

Caption ka text har album mein rakho aur har badlaav par saare albums mein chalo. Photo ko apne albums ka pata rakhna padega, aur jo chhoot gaya wo purane words dikhayega.

### Optimal

Har baat ke liye poocho wo kiski hai. Caption `Photo` mein jaata hai. List, photo ke hisaab se notes aur chuna hua cover `Album` mein. `captions()` sawaal ke waqt padhta hai. `remove` wo sab saaf karta hai jo album us photo ke baare mein jaanta tha.

```text
          0..*          0..*
   Album <>----------------> Photo
   add, remove               caption
   captions                  setCaption
   setCover, cover
   copy      |
             | for each photo in this album
             v
           note (0..1): belongs to the pair,
           not to the photo
```

## Code likho

Ek `Album` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a new caption, O(p) to show an album hai aur extra space O(p) for each album hai.

Aam galti: `copy()` mein zyada ya kam copy karna. Nayi photos se shared caption toot jaata hai; wahi list ho to dono album asal mein ek hain.

**Har baat usi object mein rakho jiski wo hai, aur list ko copy karo, uske andar ki cheezon ko nahi.**
