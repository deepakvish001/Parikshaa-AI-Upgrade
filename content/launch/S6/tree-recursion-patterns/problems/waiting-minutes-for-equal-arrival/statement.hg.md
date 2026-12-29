Binary tree ki roads par waiting minutes jodo taaki buses har aakhri stop par ek hi minute par pahunchein, aur total joda hua sabse kam ho.

- Har stop se zyada se zyada ek road left stop ko aur ek right stop ko jaati hai.
- Stop ka number wo **minutes** hain jo us stop **tak** aane wali road par lagte hain. Sabse upar wala number stand se pehle stop tak ki road hai.
- **Aakhri stop** se aage koi road nahi.
- Road ko sirf **dheema** kar sakte ho, poore minutes jodkar. Ek joda minute uske neeche ke har aakhri stop ko late karta hai.

**Jode gaye minutes ka sabse chhota total lautao.**

Function `waitingMinutes(root)` likho (Python aur C me: `waiting_minutes`) jo ye total lautaye. `root` pehla stop hai; input se tree pehle hi bana diya gaya hai.
