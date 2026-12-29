## Samasya

**Ek usage ke liye sabse sasta plan dhoondo aur plan ki apni wajah aage do.**

```text
Input                    Output
5                        added
use basic 1 10           added
pack family 200 300 20   basic 100 counted 50 minutes and 5 gb
advise 50 5              family 200 unused 50 minutes and 5 gb
advise 250 15            basic 420 counted 400 minutes and 2 gb
advise 400 2
```

50 minutes aur 5 gb ke liye ginne par 100 aata hai aur pack se 200. Jawab basic ka poora quote hai: uska daam aur uski wajah.

## Samasya samjho

- Plan ke do tarah ke jawab hain: ek quote, ya kuch nahi jab wo mumkin nahi.
- Kuch nahi ka matlab daam 0 nahi. Free plan mumkin hai, jo mumkin nahi wo sasta nahi.
- Wajah usage par nirbhar hai, isliye wo daam ke saath hi banti hai.

> **Note:** Yahan ek nahi, kai strategies se poochha jaata hai, aur unke jawab milaye jaate hain.

## Hal tak pahuncho

### Example 1: parcel bhejne ke do tareeke

Bus 40 leti hai aur kehti hai "3 kg". Post 35 leta hai aur kehta hai "2 days", par 2 kg se upar nahi. 3 kg ke liye post kuch nahi kehta, aur nateeja "bus 40 3 kg" hai.

**Kyun ye example?** Sasta tareeka mumkin nahi, aur wajah usi se aati hai jo jeeta.

### Brute force

Adviser har plan ki kism dekhe, uska daam nikaale, aur aakhir mein wajah likhe. Utna hi tez hai. Par tab har niyam adviser mein do baar hota hai, ek baar daam ke liye aur ek baar wajah ke liye.

### Optimal

`quote` ek object deta hai jisme dono hain. Adviser plans par ek baar jaata hai, sabse accha quote uske naam ke saath rakhta hai, aur aakhir mein text jodta hai. Wo na pack jaanta hai na minutes, sirf `price` aur `reason`. Isliye plan apni baat un words mein keh sakta hai jo adviser ne kabhi nahi dekhe, aur jo plan dheere jawab deta hai ya ginta hai, usse ek hi baar poochha jaata hai.

```text
   Adviser ------------------> «interface» Plan
   add, remove, advise  0..*   quote(usage)
                                ^      ^      ^        gets
                                |      |      |  ---------> Usage
                        PayPerUse    Pack    Trial          minutes, gigs
                                             (the program's)
                                  returns
                        Plan ---------------> Quote (or nothing)
                                              price, reason
```

## Code likho

Ek `Adviser` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for an advice hai aur extra space O(p) hai.

Aam galti: Pehle sirf sabse kam daam lena aur phir jeetne wale se wajah poochhna. Doosra sawaal time le sakta hai ya kuch aur jawab de sakta hai.

**Jo saath ka hai wo saath wapas aana chahiye, ek object mein.**
