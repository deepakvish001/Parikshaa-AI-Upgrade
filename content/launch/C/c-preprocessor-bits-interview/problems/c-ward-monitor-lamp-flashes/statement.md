A hospital ward monitor shows a token number in binary on 32 lamps: lamp `b` is lit when bit `b` of the number is 1. Some lamps are broken and never light. The mask `working` has bit `b` set exactly when lamp `b` works.

During a night shift the monitor shows **every number from `l` to `r`, once each**.

**Write `uint64_t flashes(uint32_t l, uint32_t r, uint32_t working)`** that returns how many times a lamp lights in all: the sum, over all shown numbers, of the number of lit lamps.

The program around it reads `t` shifts and prints one answer for each.
