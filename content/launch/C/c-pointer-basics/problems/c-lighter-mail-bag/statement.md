**Write the function `int *lighterBag(int *red, int *blue)`.** It gets the addresses of two mail bag weights and returns the address of the **lighter** one, which should get the next parcel. If both weigh the same, return the red one. It must not change any weight.

The program around the function is written for you. It does `*lighterBag(&red, &blue) += w;` for every parcel of weight `w` and then prints both bags.
