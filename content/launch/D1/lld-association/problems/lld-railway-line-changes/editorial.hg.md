## Samasya

**Stations aur lines ke links par chalkar safar dhoondho.**

```text
Input            Output
8                yes
add red agra     yes
add red delhi    yes
add blue delhi   yes
add blue goa     red blue
route agra goa   delhi
reach agra 0     delhi goa
reach agra 1     red blue
lines delhi
```

`agra` sirf `red` ko jaanta hai. `red` `delhi` par rukti hai, aur `delhi` `blue` ko bhi jaanta hai, jo `goa` par rukti hai. Do lines matlab ek change.

## Samasya samjho

- Link sirf `Line` badalti hai, aur station ko batati hai.
- Ginti change ki hai, isliye search ka ek kadam ek line hai.
- Ticket kisi aur ka niyam hai: har line ke liye, har call par usse poochho.

> **Note:** Planner ki koi field nahi hai. Jo chahiye wo call ke saath aata hai, isliye ek planner kai maps ke kaam aata hai.

## Hal tak pahuncho

### Example 1: colony ke clubs se hokar seedhi maangna

Uma chess club aur music club mein hai. Chess club mein Veer hai, music club mein Wasim. Veer yoga club mein bhi hai, jahan Xena hai, jiske paas seedhi hai. Uma pehle chess se poochhti hai, phir music se, phir un clubs se jo unke members laate hain: yoga. Peeche ka raasta yoga, chess hai.

**Kyun ye example?** Har kadam par clubs naam ke kram mein liye gaye, isliye jis pehle club mein Xena hai wahi sahi raasta deta hai.

### Brute force

Lines ke saare kram try karo. Aapas mein milti baarah lines ho to laakhon safar bante hain.

### Optimal

`start` ki valid lines naam ke kram mein lo. Mili hui lines par kram se chalo; har line usse milne wali nayi valid lines naam ke kram mein jodti hai, aur unse pehle wali line ke roop mein likhi jaati hai. Lines change ke kram mein nikalti hain, phir raaste ke naamon ke kram mein. Isliye jo pehli line `end` par rukti hai wahi jawab hai. `reach` wahi list apni limit tak padhta hai.

```text
   Station <--- 0..* ------- 0..* ---> Line
   name()                              name(), stations()
   lines()                             addStation, removeStation
      ^                                  ^
      |  walks the links                 | asks about
      |                                  |
   Planner -------- asks --------> «interface» Ticket
   route(start, end, ticket)           validOn(line)
   reach(start, changes, ticket)         ^
                                         |
                               BanList (the program's)
```

## Code likho

Ek `Planner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S·L + L log L) for a question, S stops on all lines, L lines hai aur extra space O(L) hai.

Aam galti: Planner mein safar yaad rakhna. Line ka station hat jaata hai, ticket badalta hai, doosre map mein wahi naam hote hain, aur purana jawab galat ho jaata hai.

**Jab objects apne padosiyon ko jaante hain, to search ko sirf shuru karne ki jagah chahiye.**
