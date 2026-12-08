# Content batch runs

This folder holds the runs of `scripts/content-batch.mjs` (docs/learn/launch/CONTENT-PROMPTS.md, Hissa C, "Batch se
chalana"). Each run is `<run>/`: the requests and manifest from `plan`, the replies, report, state and `delivery/` from
`fetch`, and `check.json` and `report.md` from `check`. A fix round is `<run>-fix<N>/`; its files go into the first
run's `delivery/`.

Only this README is in git (`.gitignore`): runs hold the model's replies and the run's settings. Nothing here is live
content: a delivery goes into `content/launch/` only through Hissa C's gates and import commands, after review.

Because runs and the ledger (`.content-batch/`) stay on this machine, `submit` and `fetch` print a `handoff` row (run,
job and selection, batch id, money; no model name): put it in `docs/LEARN-HANDOFF.md`. A new session gets a run back
with `plan` (same selection and `--name`) and `recover <run> --batch <id>`, and the spend with `ledger --add-spent`.
