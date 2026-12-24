Ek bazaar ki line me `n` stalls hain. Stall `i` ek cheez bechta hai, jo string `s` ka ek letter hai, aur us stall ka din bhar ka kiraya `cost[i]` hai. Farida ko stalls ka ek **lagaataar hissa** kiraye par lena hai. Uski khareed list `t` us hisse ke andar poori honi chahiye: hisse me aage badhte hue wo `t` ki cheezein **kram se** khareedti hai, har cheez ek stall se. Kiraya hisse ke har stall ka lagta hai, chhode hue stalls ka bhi.

**Aise hisse ka sabse kam total kiraya aur uske pehle stall ki position batao** (1 se gini hui). Agar kai hisson ka kiraya sabse kam ho, to sabse chhoti pehli position lo. Agar koi hissa kaam nahi karta, to jawab `-1 0` hai.

Function `cheapestStretch(s, t, cost)` likho (Python aur C me: `cheapest_stretch`) jo dono number lautaye.
