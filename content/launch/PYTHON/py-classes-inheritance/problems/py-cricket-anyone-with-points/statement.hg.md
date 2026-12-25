Ek cricket club sabko ek hi list mein rakhta hai: batters, bowlers, fans, coaches, guests aur baad mein jude naye tarah ke members. Ye classes aapas mein **judi nahi** hain. Inme se kuch `points()` call par points deti hain.

**Function `tally(people)` likho.** Koi person tabhi ginta hai jab `person.points` ho **aur use call kiya ja sake**. Teen cheezon ka tuple lautao:

- kitne log gine gaye,
- unke `points()` ka jod,
- sabse zyada points wale ka `name`; barabari par list mein pehle wala; koi na gina jaaye to `-`.

Points zero ya negative ho sakte hain. Coach ke paas `points` naam ka sirf ek number hai, jise call nahi kar sakte. Guest ko apna `points` function object par milta hai, class mein nahi. Aisi nayi classes bhi aa sakti hain jo tumne kabhi nahi dekhi.
