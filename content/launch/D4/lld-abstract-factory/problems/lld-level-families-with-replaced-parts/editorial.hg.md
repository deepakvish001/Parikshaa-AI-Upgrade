## Samasya

**Aisi factory banao jo apni calls parent factory ko bhej de aur ek ek hissa badal sake.**

```text
Input               Output
10                  bear grass
kit forest          bear 30
kit snow            bear beaten honey
kit level 1         bear grass
replace 3 enemy 2   10
room 3
look
hit 20
hit 30
look
coins
```

Level enemy snow kit se leta hai aur baaki forest se. Bear ko 50 chahiye, aur 20 aur 30 theek utne hi hain.

## Samasya samjho

- `LevelKit` ka interface wahi hai jo worlds ka, isliye level kisi level ka parent ho sakta hai.
- Level ye rakhta hai ki har hissa kahan se aata hai, hissa khud nahi.
- Room ke paas bane hue objects hain. Kit ka change sirf usme dikhta hai jo baad mein banta hai.

> **Note:** Call ko doosre object tak aage bhejna delegation hai. Isse level game chalte hue inherit karta hai, jo subclass nahi kar sakti.

## Hal tak pahuncho

### Example 1: din wale level ke upar raat wala level

Din forest ke peeche chalta hai aur raat din ke peeche. Raat ground ko ice se badalti hai. Phir din enemy ko bear se badalta hai. Raat ke naye room mein ab ice par bear hai, aur 21 ka hit 10 ghataata hai, isliye 40 bachta hai.

**Kyun ye example?** Ek hissa raat ka apna hai aur ek do levels se neeche aata hai.

### Brute force

Level bante waqt parent ke teeno banane wale copy kar lo. Dhoondhna chhota hai, par jo parent baad mein badle uske levels peeche reh jaate hain. 60 tak kits hain, aur kisi ko wo sab dhoondhne padenge jo usse jude hain. Har mixture ke liye subclass aur bhi bura hai: do worlds aur teen hisse hi 8 bana dete hain.

### Optimal

`LevelKit` mein parent aur teen sources rakho, shuru mein sab parent ke barabar. `makeEnemy` enemy ke source se maangta hai, aur baaki do bhi aise hi. Replace ek source badalta hai, restore use wapas parent par rakhta hai. `Room` ek kit leta hai, zaroorat ke pal usse maangta hai, aur kabhi nahi jaanta ki wo kitni gehri hai.

```text
              «interface» WorldKit <------------------+
        makeEnemy, makeGround, makePrize              |
          ^        ^        ^           ^             |
          |        |        |           |             |
     ForestKit  SnowKit  the program's  LevelKit      |
                         kit            enemyFrom ----+
                                        groundFrom ---+
     Room ------> WorldKit              prizeFrom ----+
     look, hit    (which one,
     coins         it never asks)    makes: Enemy, Ground, Prize
```

## Code likho

Ek `LevelKit` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) for a part, d levels deep hai aur extra space O(k) for k kits hai.

Aam galti: Wo source rakhna jo parent abhi istemal karta hai, ya pehle se bana hua enemy. Dono ek pal ko jama dete hain, aur haara hua enemy strength 0 ke saath laut aata hai.

**Kisi object se inherit karna ho to call ke waqt usse maango, uski copy mat banao.**
