## Samasya

**Wiring mein missing parts, circles aur captives jaancho, aur sirf sahi wiring start karo.**

```text
Input                        Output
8                            yes
put page request 2 user db   yes
put user request 0           missing:page:db
check                        no
start                        yes
put db single 0              yes
start                        page#3(user#2,db#1)
serve page                   page#5(user#4,db#1)
serve page
```

Page ko db chahiye jo kisi ne put nahi kiya, isliye pehla start mana hota hai. Doosra start db 1 banata hai. Do serve users 2 aur 4 aur pages 3 aur 5 banate hain.

## Samasya samjho

- Needs naamon ki list hai. Use bina koi maker chalaye padha ja sakta hai.
- Fresh part utna hi jeeta hai jitna use rakhne wala. Isliye wo apne request parts single holder tak pahuncha deta hai.
- Single part doosre single part ko rakhe to theek hai; captive ka holder sirf andar wala hai.

> **Note:** Captive part khatarnak hai kyunki kuch crash nahi hota: pehle customer ka data bas sabke liye reh jaata hai.

## Hal tak pahuncho

### Example 1: ek menu jise cart chahiye

Menu single hai aur use fresh card chahiye, aur card ko request ka cart chahiye. Check `captive:menu:cart` kehta hai. Menu request ho to check khaali hai.

**Kyun ye example?** Menu ki seedhi needs theek lagti hain, aur galti ek kadam aage hi dikhti hai.

### Brute force

Parts maangne par banao. Missing part pehle customer par dikhta hai, circle kabhi khatam nahi hota, aur captive part hafton tak doosron ka data dikhata hai.

### Optimal

Ek chaal likho jo batati hai ki part kahan kahan pahunchta hai. Bina rok ke wo circles deti hai: do parts jo ek doosre tak pahunchte hain. Sirf `fresh` se aage badhne par captives deti hai. Ek function parts banata hai, container ke ek map aur har request ke ek map ke saath.

```text
   Container  o------------->  Rule (one for each name)
   put                         lifetime, needs, maker
   check  -- reads only lifetimes and needs
   start  -- check is empty: makes the single parts, keeps them
   serve  -- a map for this request
                |
                v
         maker(list of finished parts) -> Part
```

## Code likho

Ek `Container` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · e) for a check, with n parts and e needs hai aur extra space O(n + e) hai.

Aam galti: Part ko circle mein batana kyunki uski chaal circle par khatam hoti hai. Ho sakta hai use sirf circle ka ek part chahiye aur wo khud theek ho.

**Wiring ko data ki tarah likho, to chalne se pehle use jaancha ja sakta hai.**
