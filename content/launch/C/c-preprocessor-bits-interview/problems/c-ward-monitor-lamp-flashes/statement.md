**Write `uint64_t flashes(uint32_t l, uint32_t r, uint32_t working)`.** For **every number from `l` to `r`, once each**, count the bits that are 1 in the number and also 1 in `working`, and return the sum of these counts.

A monitor shows the number in binary on 32 lamps: lamp `b` is lit when bit `b` of the number is 1. Some lamps are broken and never light. The mask `working` has bit `b` set exactly when lamp `b` works. The result is how many times a lamp lights in all.

The program around it reads `t` shifts and prints one answer for each.
