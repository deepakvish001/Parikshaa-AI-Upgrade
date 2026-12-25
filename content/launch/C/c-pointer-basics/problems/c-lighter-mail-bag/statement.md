A post office fills two mail bags, the red bag and the blue bag. Each new parcel goes into the bag that is **lighter at that moment**. If both weigh the same, it goes into the red bag.

**Write the function `int *lighterBag(int *red, int *blue)`.** It gets the addresses of the two bag weights and returns the address of the weight that should get the next parcel. It must not change any weight.

The program around the function is written for you. It does `*lighterBag(&red, &blue) += w;` for every parcel of weight `w` and then prints both bags.
