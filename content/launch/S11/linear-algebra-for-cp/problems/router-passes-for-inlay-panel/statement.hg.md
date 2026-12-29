Panel me `n` rows aur `m` columns ke chhote squares hain, shuru me saare **halke** (light), aur target batata hai ki kaunse squares aakhir me **gehre** (dark) hone chahiye. **Target ko sabse kam passes me banao, aur passes dikhao.**

Ek **pass** me tum rows ka koi set aur columns ka koi set chunte ho, aur har wo square **flip** hota hai (light se dark, dark se light) jiski row aur column dono set me hain. Koi bhi order aur koi bhi sabse chhota jawab chalega.

Function `routerPasses(panel)` likho (Python aur C me: `router_passes`). Ye passes ki list lautata hai, har pass do strings ki jodi hai: chuni rows (lambai `n`) aur chune columns (lambai `m`), chune hue par `1`.
