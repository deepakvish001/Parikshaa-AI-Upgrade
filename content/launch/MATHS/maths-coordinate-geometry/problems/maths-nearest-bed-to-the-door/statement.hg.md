School hostel me ek bada dormitory hai, jo map par ek flat grid jaisa bana hai. Darwaza point `(px, py)` par hai aur bed number `i` point `(x_i, y_i)` par. Warden sabse pehle darwaze ke sabse paas wale bed ko jagana chahta hai.

Yahan doori ka matlab **straight line distance** hai: ek point se doosre tak tane hue dhaage ki lambai. Pythagoras ke rule se wo `√(dx² + dy²)` hoti hai, jahan `dx` aur `dy` x aur y values ke farq hain.

**Sabse paas wale bed ka number batao, aur ye bhi ki theek utni hi sabse chhoti doori par kitne bed hain.** Kai bed barabar paas hon to sabse chhota bed number do. Do bed ek hi point par ho sakte hain (bunk bed).

Function `nearestBed(px, py, beds)` likho (Python aur C me: `nearest_bed`).
