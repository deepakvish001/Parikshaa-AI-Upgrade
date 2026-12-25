Ek cave me `n` caverns hain. Survey team cavern `1` se andar aati hai. `i = 2, ..., n` ke liye ek passage cavern `i` ko cavern `p_i` se jodta hai, isliye caverns ek tree banate hain.

**Camp zone** caverns ka aisa set hai jisme cavern `1` ho aur jo connected ho: set ke kisi bhi cavern se kisi bhi doosre tak set se bahar nikle bina ja sakte ho.

Baarish aane wali hai, aur tumhe `q` forecasts milte hain. Har forecast `k` alag caverns batata hai jinme paani bhar jaayega. **Har forecast ke liye un camp zones ko gino jinme paani wala koi cavern nahi hai.** Forecasts ek doosre par asar nahi daalte. Ginti bahut badi hai, isliye har ek ko `1009` se divide karne par bacha remainder do.

Function `campZones(n, up, floods)` likho (Python aur C me: `camp_zones`) jo `q` jawab de.
