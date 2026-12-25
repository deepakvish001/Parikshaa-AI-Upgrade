## Samasya

**Teen tarah ke card aise kaise banayein ki ek hi `play` method sabke liye chale?**

```text
Input      Output
3          cards 1
1 3 7      points 95
2 1 30 2   7 fifty
4 1        7 both ways
           all+bowl 95
           AllRounder leaves 7
           Bowler leaves 7
           Player leaves 7 95
           cards 0
```

All-rounder runs, wicket points aur bonus jodta hai, isliye dono cheer lines aati hain. Program khatam hone par teeno destructors child se upar ki taraf chalte hain.

## Samasya samjho

- Squad sirf `Player` pointers jaanti hai.
- `points` aur `cheer` `play` ke andar se pooche jaate hain.
- Total sirf `Player` ka hai.

> **Note:** fifty wala rule ek match dekhta hai, total kabhi nahi.

## Hal tak pahuncho

### Example 1: teen wickets wala bowler

Bowler 4 runs banata hai aur 3 wickets leta hai. `play` `points` call karta hai, object `Bowler` hai to uska version chalta hai: wo `Player::points` se 4 leta hai aur 75 jodta hai. Result 79 total mein judta aur print hota hai. Ye 50 se kam nahi, isliye `cheer` chalta hai. Bowler ne use badla nahi, to base wala version fifty line print karta hai.

**Kyun ye example?** bowler ne ek step badla aur doosra muft mein mil gaya.

### Brute force

Ek class mein type number rakho aur `if` chains likho. Chalta hai, par har naye card ke liye har chain badalni padti hai, aur ek bhoolna aasaan hai.

### Optimal

`Player::play` mein steps rakho: points nikaalo, jodo, print karo, aur zaroorat ho to cheer karo. `points` aur `cheer` ko virtual aur `protected` banao, taaki sirf family use kare. `Bowler` aur `AllRounder` unhe override karte hain aur pehle parent wala version call karte hain. Virtual destructor se `unique_ptr<Player>` poora object destroy karta hai, child hissa pehle. Cards sirf `Player` ginta hai, isliye koi card do baar nahi ginta.

## Code likho

Ek `AllRounder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: parent ka `cheer` call kiye bina override karna, ya all-rounder mein `Player::points` se ek level chhod dena.

**Base kaam ka order tay karta hai, aur har child sirf apna farq jodta hai.**
