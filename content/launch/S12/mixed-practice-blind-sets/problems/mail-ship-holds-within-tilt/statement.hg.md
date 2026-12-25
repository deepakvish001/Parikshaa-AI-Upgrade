Ek mail ship me left hold aur right hold hai. Quay par `n` parcel rakhe hain, aur wo **diye gaye kram me ek-ek karke** chadhaye jaate hain. Parcel `i` ka wazan `w[i]` hai, aur har parcel dono me se ek hold me jaata hai.

**Tilt** matlab left hold ka total wazan minus right hold ka total wazan. Captain ke do niyam hain:

- **har** parcel ke baad tilt `-B` aur `B` ke beech hona chahiye;
- aakhri parcel ke baad tilt `-T` aur `T` ke beech hona chahiye.

**Har parcel ke liye hold chunne ke aise tareeke gino jinme dono niyam poore hon.** Do tareeke alag hain agar koi parcel alag hold me jaata hai.

Function `safeLoadings(n, w, B, T)` likho (Python aur C me: `safe_loadings`) jo ye ginti lautaye.
