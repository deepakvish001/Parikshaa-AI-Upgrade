## Samasya

**Indore ka Bitwise Coding Club har naye member ka swagat lab ki screen par karta hai. Member ka naam pehle se padha hua hai. Screen ko 2 line dikhani hain: `Welcome to Parikshaa Studio`, phir `Happy coding, <name>!`.**

```text
Input:  Meera
Output: Welcome to Parikshaa Studio
        Happy coding, Meera!
```

Line 1 kabhi nahi badalti. Line 2 naam ko `Happy coding, ` aur `!` ke beech rakhti hai.

## Samasya samjho

`namaste-board` me aapne ek line chhapi thi. Ab output me 2 line hain, aur isse ek naya idea aata hai: line ka khatam hona bhi ek cheez hai jo aap chhapte ho.

> **Note:** New line output ka ek asli character hai. Ise aksar `\n` likhte hain. Agar ye chhoot jaaye, to do line ek lambi line ban jaati hain, aur judge Wrong Answer kehta hai.

**Input.** Ek line me ek shabd: member ka naam. Starter ne ise pehle hi `name` naam ke variable me padh liya hai.

- Kya naam khaali ho sakta hai? **Nahi.** Isme 1 se 20 letters hain.
- Kya isme space ya digit ho sakte hain? **Nahi.** Sirf English letters, `a` se `z` aur `A` se `Z`.
- Kya ye kisi bhi case me ho sakta hai, jaise `ZOYA` ya `rAhUl`? **Haan.** Hum ise bilkul waisa hi chhaapte hain jaisa type hua.

**Output.** Do line. Har line ko tukde-tukde dekho.

Line 1 me sirf fixed text hai:

1. `Welcome`, capital `W` ke saath.
2. Ek space, phir `to`, phir ek space.
3. `Parikshaa` capital `P` ke saath, ek space, aur `Studio` capital `S` ke saath.
4. Phir line khatam.

Line 2 me 3 tukde hain:

1. `Happy coding, `: capital `H`, `coding` ke turant baad comma, aur comma ke baad ek space.
2. Naam, bina badle.
3. `!`, usse pehle koi space nahi. Phir line khatam.

**Process.** Hum kuch nahi badalte. Bas 2 line sahi kram me chhaapte hain. Poori skill har character sahi rakhna hai, line ke ant samet.

Solution ki shakal ye hai:

```text
READ name            (already done by the starter)
PRINT "Welcome to Parikshaa Studio"   then end the line
PRINT "Happy coding, " + name + "!"   then end the line
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Meera` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, Meera!`

Kyun ye example? Ye pehla sample hai. Ye dono line aur har line ki exact spacing dikhata hai.

**Udaharan 2:** `A` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, A!`

Kyun ye example? Ye sabse chhota allowed naam hai. Line 1 tab bhi poori lambi hai. Sirf line 2 chhoti hoti hai.

**Udaharan 3:** `Studio` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, Studio!`

Kyun ye example? Naam line 1 ke ek shabd jaisa hai. Program ko isse fark nahi padna chahiye. Line 1 fixed text hai, aur line 2 bas wahi use karti hai jo `name` me hai.

**Udaharan 4:** `Bhagyalakshmiranjani` → line 1 `Welcome to Parikshaa Studio`, line 2 `Happy coding, Bhagyalakshmiranjani!`

Kyun ye example? Ye sabse lamba allowed naam hai (20 letters). C me char array ko 20 letters aur end marker rakhne chahiye.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Line 1 har test me same hai. Ye `name` ko bilkul use nahi karti.
- Line 2 ki shakal Namaste board jaisi hai: fixed shuruaat, naam, `!`.
- Output me hamesha bilkul 2 line hoti hain, isliye na koi faisla hai, na koi loop.

### Brute force

Sabse seedha tareeka hai poori screen ko ek text ki tarah banana. Line 1 ka har character jodo, phir ek new-line character, phir line 2 ka har character, phir ek aur new-line character. Text ko ek baar chhapo.

```text
screen ← empty
FOR each character c in "Welcome to Parikshaa Studio": add c to screen
add NEWLINE to screen
FOR each character c in "Happy coding, ": add c to screen
FOR each letter c in name: add c to screen
add "!" to screen
add NEWLINE to screen
PRINT screen
```

Ye sahi hai. Par dono new-line characters aapko khud yaad rakhne padte hain. Ek bhool gaye to output toot jaata hai. Isse ek kaam ki baat seekhne ko milti hai: **output bas characters hai, aur line ka ant bhi unme se ek hai.**

### Optimal

Zyaadatar languages me aisa print hai jo line khud khatam karta hai: Python me `print`, Java me `System.out.println`, JavaScript me `console.log`. C++ aur C me `"\n"` aapko khud jodna hota hai. Isliye har line ke liye ek print use karo.

```text
PRINT "Welcome to Parikshaa Studio"   (ends the line)
line ← "Happy coding, " + name + "!"
PRINT line                            (ends the line)
```

**Ek galat raasta.** Java me beginner line 1 ke liye `System.out.print` aur line 2 ke liye `System.out.println` likhta hai. `print` line khatam nahi karta. Screen par `Welcome to Parikshaa StudioHappy coding, Meera!` ek hi line me aata hai. Judge Wrong Answer kehta hai. **Seekh: Java me `println` line khatam karta hai aur `print` nahi.**

**Ek aur galat raasta.** Kuch beginners line 1 jaldi me `welcome to parikshaa studio` type kar dete hain. Insaan ko ye same lagta hai. Par judge ke liye `W` aur `w` alag characters hain. Fixed text statement se letter-by-letter copy karo.

**Ek aur.** Line 2 me comma chhodne se `Happy coding Meera!` banta hai. Bas ek character kam hai, phir bhi Wrong Answer hai.

## Code likho

Agar examples aur pseudocode saaf hain, to code chhota hai. Submit se pehle ye check karo:

- Kya maine bilkul 2 line chhapi, sahi kram me?
- Kya har line new line par khatam hoti hai? (Java me: dono baar `println`.)
- Kya maine `Welcome to Parikshaa Studio` capital `W`, `P` aur `S` ke saath copy kiya?
- Kya `coding` ke baad comma hai aur comma ke baad ek space?
- Kya maine variable `name` use kiya, sample ka naam nahi?
- Kya maine kuch aur nahi chhapa, jaise `Enter your name`?

[[code-tabs]]

> **Note:** C++ me line khatam karne ke do tareeke hain: `"\n"` aur `endl`. Dono new line chhaapte hain. `endl` har baar output ko flush bhi karta hai, jo bahut si line chhapne par dheema padta hai. Is course me hum `"\n"` use karte hain.

## Jaancho aur seekho

Chalo sample `Meera` par code ka dry run karte hain.

[[visual:welcome-dry-run]]

| Kadam | name | line | ab tak chhapa |
|---|---|---|---|
| read | `Meera` | – | – |
| first | `Meera` | – | `Welcome to Parikshaa Studio` |
| build | `Meera` | `Happy coding, Meera!` | `Welcome to Parikshaa Studio` |
| second | `Meera` | `Happy coding, Meera!` | dono line |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Line 1 ki lambai fixed hai, aur line 2 naam ke saath badhti hai.

**Space complexity kya hai?** Judi hui line 2 ke liye O(L). Agar tukde ek-ek karke chhapo, to extra jagah nahi lagti.

**Dilchasp observations.**

- Line 1 har test me same hai, isliye usme koi bhi galti har test fail karti hai.
- Judge line ke ant ke spaces ignore karta hai, par beech me chhooti line ka ant ignore nahi karta.
- Har line ke liye ek print code ko output ke kareeb rakhta hai. Code me har line dikhti hai.

**Aam galtiyan.**

- Java me `println` ki jagah `print`, jisse 2 line jud jaati hain.
- Fixed line me chhote letters: `welcome to parikshaa studio`.
- `coding` ke baad comma chhoot gaya, ya `!` se pehle space.
- `name` ki jagah sample ka naam chhaapna.

**Related sawaal.** Agar line 2 mushkil lagi to `namaste-board` par wapas jao. Phir `train-platform-board` try karo, jahan ek line me ek shabd aur ek number hai.

**Interview follow-up.** Agar swagat me 5 line chahiye hon, aur sirf aakhri line naam use kare, to? Kuch naya nahi chahiye: har line ke liye ek print, kram se. Baad me loops chapter me aap bahut si line bina har print haath se likhe chhapoge.

> **Note:** Agar output sahi dikhe par judge Wrong Answer kahe, to use expected output se line-by-line milao. Pehle line ki ginti dekho, phir capitals, phir commas.

**Do line matlab do line ke ant: har line chhapo, aur har line khatam karo.**
